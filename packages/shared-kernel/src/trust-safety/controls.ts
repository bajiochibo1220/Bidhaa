import { createSafetyReport, type SafetyAccessClassification, type SafetyReport, type SafetyTargetReference } from './cases.ts';

export interface AuthenticatedSafetyActor {
  readonly subjectRef: string;
  readonly authenticated: true;
}

export type ContactControl = 'anyone' | 'connections_only' | 'nobody';

export interface SafetyReportSubmission {
  readonly idempotencyKey: string;
  readonly targetRef: SafetyTargetReference;
  readonly category: string;
  readonly policyId: string;
  readonly policyVersion: string | null;
  readonly reasonCode: string;
  readonly evidenceReferences: readonly string[];
  readonly accessClassification: SafetyAccessClassification;
  readonly retentionBasis: string;
}

export interface OwnSafetyReportStatus {
  readonly reportId: string;
  readonly status: SafetyReport['status'];
  readonly submittedAt: string;
}

interface StoredReport {
  readonly report: SafetyReport;
  readonly requestFingerprint: string;
}

function assertAuthenticatedActor(actor: AuthenticatedSafetyActor): string {
  if (actor.authenticated !== true || typeof actor.subjectRef !== 'string' || actor.subjectRef.trim().length === 0) {
    throw new Error('A trusted authenticated actor is required');
  }
  return actor.subjectRef.trim();
}

function assertExactFields(value: object, allowed: readonly string[]): void {
  const allowedFields = new Set(allowed);
  const unexpected = Object.keys(value).find((field) => !allowedFields.has(field));
  if (unexpected) throw new TypeError(`Unexpected safety submission field: ${unexpected}`);
}

function blockKey(ownerRef: string, targetRef: string): string {
  return `${ownerRef}\u0000${targetRef}`;
}

function reportFingerprint(input: SafetyReportSubmission): string {
  return JSON.stringify({
    targetRef: input.targetRef,
    category: input.category,
    policyId: input.policyId,
    policyVersion: input.policyVersion,
    reasonCode: input.reasonCode,
    evidenceReferences: [...input.evidenceReferences],
    accessClassification: input.accessClassification,
    retentionBasis: input.retentionBasis,
  });
}

export class SafetyInteractionStore {
  private readonly reports = new Map<string, StoredReport>();
  private readonly reportRequests = new Map<string, string>();
  private readonly blocks = new Set<string>();
  private readonly contactControls = new Map<string, ContactControl>();
  private readonly createId: () => string;

  constructor(createId: () => string = () => crypto.randomUUID()) {
    this.createId = createId;
  }

  submitReport(
    actor: AuthenticatedSafetyActor,
    input: SafetyReportSubmission,
    submittedAt: string,
  ): SafetyReport {
    const reporterRef = assertAuthenticatedActor(actor);
    assertExactFields(input, [
      'idempotencyKey', 'targetRef', 'category', 'policyId', 'policyVersion',
      'reasonCode', 'evidenceReferences', 'accessClassification', 'retentionBasis',
    ]);
    const idempotencyKey = input.idempotencyKey.trim();
    if (!idempotencyKey) throw new TypeError('An idempotency key is required');

    const requestKey = blockKey(reporterRef, idempotencyKey);
    const fingerprint = reportFingerprint(input);
    const existingReportId = this.reportRequests.get(requestKey);
    if (existingReportId) {
      const existing = this.reports.get(existingReportId);
      if (!existing) throw new Error('Safety report idempotency record is inconsistent');
      if (existing.requestFingerprint !== fingerprint) {
        throw new Error('An idempotency key was reused for a different safety report');
      }
      return existing.report;
    }

    const reportId = this.createId().trim();
    if (!reportId || this.reports.has(reportId)) throw new Error('Safety report id is invalid or duplicated');
    const report = createSafetyReport({
      reportId,
      reporterRef,
      targetRef: input.targetRef,
      category: input.category,
      policyId: input.policyId,
      policyVersion: input.policyVersion,
      reasonCode: input.reasonCode,
      submittedAt,
      evidenceReferences: input.evidenceReferences,
      accessClassification: input.accessClassification,
      retentionBasis: input.retentionBasis,
    });

    this.reports.set(reportId, { report, requestFingerprint: fingerprint });
    this.reportRequests.set(requestKey, reportId);
    return report;
  }

  getOwnReportStatus(actor: AuthenticatedSafetyActor, reportId: string): OwnSafetyReportStatus | null {
    const subjectRef = assertAuthenticatedActor(actor);
    const report = this.reports.get(reportId)?.report;
    if (!report || report.reporterRef !== subjectRef) return null;
    return {
      reportId: report.reportId,
      status: report.status,
      submittedAt: report.submittedAt,
    };
  }

  setBlock(actor: AuthenticatedSafetyActor, targetSubjectRef: string, blocked: boolean): void {
    const subjectRef = assertAuthenticatedActor(actor);
    const targetRef = targetSubjectRef.trim();
    if (!targetRef || targetRef === subjectRef) throw new TypeError('A different target subject is required');
    const key = blockKey(subjectRef, targetRef);
    if (blocked) this.blocks.add(key);
    else this.blocks.delete(key);
  }

  getBlockedSubjects(actor: AuthenticatedSafetyActor): readonly string[] {
    const subjectRef = assertAuthenticatedActor(actor);
    const prefix = `${subjectRef}\u0000`;
    return [...this.blocks]
      .filter((key) => key.startsWith(prefix))
      .map((key) => key.slice(prefix.length))
      .sort();
  }

  setContactControl(actor: AuthenticatedSafetyActor, control: ContactControl): void {
    const subjectRef = assertAuthenticatedActor(actor);
    if (!['anyone', 'connections_only', 'nobody'].includes(control)) {
      throw new TypeError('Contact control is invalid');
    }
    this.contactControls.set(subjectRef, control);
  }

  canContact(senderRef: string, recipientRef: string, areConnected = false): boolean {
    if (!senderRef.trim() || !recipientRef.trim() || senderRef === recipientRef) return false;
    if (this.blocks.has(blockKey(senderRef, recipientRef)) || this.blocks.has(blockKey(recipientRef, senderRef))) {
      return false;
    }
    const control = this.contactControls.get(recipientRef) ?? 'anyone';
    return control === 'anyone' || (control === 'connections_only' && areConnected);
  }
}
