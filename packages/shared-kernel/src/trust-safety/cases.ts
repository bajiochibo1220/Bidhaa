import type { TrustSafetyPolicyRegistry } from './policy.js';

export type SafetyAccessClassification = 'internal' | 'restricted' | 'specialist_only';
export type ModerationCaseStatus =
  | 'open'
  | 'triaged'
  | 'under_review'
  | 'escalated'
  | 'resolved'
  | 'appealed'
  | 'closed';

export interface SafetyTargetReference {
  readonly type: string;
  readonly id: string;
}

export interface SafetyReport {
  readonly reportId: string;
  readonly reporterRef: string;
  readonly targetRef: SafetyTargetReference;
  readonly category: string;
  readonly policyId: string;
  readonly policyVersion: string | null;
  readonly reasonCode: string;
  readonly status: 'submitted';
  readonly submittedAt: string;
  readonly evidenceReferences: readonly string[];
  readonly accessClassification: SafetyAccessClassification;
  readonly retentionBasis: string;
}

export interface ModerationCase {
  readonly caseId: string;
  readonly reportIds: readonly string[];
  readonly openedByRef: string;
  readonly targetRef: SafetyTargetReference;
  readonly policyId: string;
  readonly policyVersion: string | null;
  readonly reasonCode: string;
  readonly status: ModerationCaseStatus;
  readonly openedAt: string;
  readonly updatedAt: string;
  readonly evidenceReferences: readonly string[];
  readonly accessClassification: SafetyAccessClassification;
  readonly retentionBasis: string;
}

export interface ModerationDecision {
  readonly decisionId: string;
  readonly caseId: string;
  readonly actorRef: string;
  readonly targetRef: SafetyTargetReference;
  readonly policyId: string;
  readonly policyVersion: string;
  readonly reasonCode: string;
  readonly action: 'warn' | 'limit' | 'remove' | 'restore' | 'dismiss' | 'escalate';
  readonly occurredAt: string;
  readonly evidenceReferences: readonly string[];
  readonly accessClassification: SafetyAccessClassification;
  readonly retentionBasis: string;
}

export interface SafetyEnforcement {
  readonly enforcementId: string;
  readonly caseId: string;
  readonly actorRef: string;
  readonly targetRef: SafetyTargetReference;
  readonly policyId: string;
  readonly policyVersion: string;
  readonly reasonCode: string;
  readonly action: 'warn' | 'limit' | 'remove' | 'suspend' | 'terminate' | 'restore';
  readonly effectiveAt: string;
  readonly expiresAt?: string;
  readonly evidenceReferences: readonly string[];
  readonly accessClassification: SafetyAccessClassification;
  readonly retentionBasis: string;
}

export interface SafetyAppeal {
  readonly appealId: string;
  readonly caseId: string;
  readonly appellantRef: string;
  readonly targetRef: SafetyTargetReference;
  readonly policyId: string;
  readonly policyVersion: string;
  readonly reasonCode: string;
  readonly status: 'submitted';
  readonly submittedAt: string;
  readonly evidenceReferences: readonly string[];
  readonly accessClassification: SafetyAccessClassification;
  readonly retentionBasis: string;
}

export interface SafetyAuditEvent {
  readonly eventId: string;
  readonly caseId: string;
  readonly actorRef: string;
  readonly targetRef: SafetyTargetReference;
  readonly policyId: string;
  readonly policyVersion: string;
  readonly reasonCode: string;
  readonly action: string;
  readonly occurredAt: string;
  readonly evidenceReferences: readonly string[];
  readonly accessClassification: SafetyAccessClassification;
  readonly retentionBasis: string;
}

export type SafetyCaseRole =
  | 'safety_moderator'
  | 'privacy_officer'
  | 'security_responder'
  | 'child_safety_specialist'
  | 'legal_responder';

export interface SafetyCaseReader {
  readonly subjectRef: string;
  readonly roles: readonly SafetyCaseRole[];
  readonly assignedCaseIds: readonly string[];
}

export interface ModerationCaseView {
  readonly caseId: string;
  readonly targetRef: SafetyTargetReference;
  readonly policyId: string;
  readonly policyVersion: string | null;
  readonly reasonCode: string;
  readonly status: ModerationCaseStatus;
  readonly evidenceReferences: readonly string[];
  readonly accessClassification: SafetyAccessClassification;
  readonly retentionBasis: string;
}

const CASE_TRANSITIONS: Readonly<Record<ModerationCaseStatus, readonly ModerationCaseStatus[]>> = {
  open: ['triaged', 'closed'],
  triaged: ['under_review', 'escalated', 'closed'],
  under_review: ['escalated', 'resolved'],
  escalated: ['under_review', 'resolved'],
  resolved: ['appealed', 'closed'],
  appealed: ['resolved', 'closed'],
  closed: [],
};

const CASE_ROLES: Readonly<Record<SafetyAccessClassification, readonly SafetyCaseRole[]>> = {
  internal: ['safety_moderator', 'privacy_officer', 'security_responder', 'child_safety_specialist', 'legal_responder'],
  restricted: ['safety_moderator', 'privacy_officer', 'security_responder'],
  specialist_only: ['child_safety_specialist', 'legal_responder'],
};

function assertKnownFields(value: object, allowedFields: readonly string[]): void {
  const allowed = new Set(allowedFields);
  const unexpected = Object.keys(value).find((key) => !allowed.has(key));
  if (unexpected) throw new TypeError(`Unexpected safety contract field: ${unexpected}`);
}

function requiredString(value: unknown, field: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new TypeError(`${field} is required`);
  }
  return value.trim();
}

function nullableString(value: unknown, field: string): string | null {
  if (value === null) return null;
  return requiredString(value, field);
}

function timestamp(value: unknown, field: string): string {
  const result = requiredString(value, field);
  if (Number.isNaN(Date.parse(result))) throw new TypeError(`${field} must be a valid timestamp`);
  return result;
}

function targetReference(value: unknown): SafetyTargetReference {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new TypeError('target reference is required');
  }
  assertKnownFields(value, ['type', 'id']);
  const candidate = value as { readonly type?: unknown; readonly id?: unknown };
  return {
    type: requiredString(candidate.type, 'target type'),
    id: requiredString(candidate.id, 'target id'),
  };
}

function evidenceReferences(value: unknown): readonly string[] {
  if (!Array.isArray(value)) throw new TypeError('evidence references must be an array of opaque reference ids');
  const references = value.map((reference) => requiredString(reference, 'evidence reference'));
  if (new Set(references).size !== references.length) {
    throw new TypeError('evidence references must be unique');
  }
  return references;
}

function accessClassification(value: unknown): SafetyAccessClassification {
  if (value === 'internal' || value === 'restricted' || value === 'specialist_only') return value;
  throw new TypeError('access classification is invalid');
}

function reasonCode(value: unknown): string {
  const result = requiredString(value, 'reason code');
  if (!/^[A-Z0-9][A-Z0-9_.:-]*$/.test(result)) {
    throw new TypeError('reason code must use an approved code format');
  }
  return result;
}

function validateCommon(input: {
  readonly actorRef: unknown;
  readonly targetRef: unknown;
  readonly policyId: unknown;
  readonly policyVersion: unknown;
  readonly reasonCode: unknown;
  readonly occurredAt: unknown;
  readonly evidenceReferences: unknown;
  readonly accessClassification: unknown;
  readonly retentionBasis: unknown;
}) {
  return {
    actorRef: requiredString(input.actorRef, 'actor reference'),
    targetRef: targetReference(input.targetRef),
    policyId: requiredString(input.policyId, 'policy id'),
    policyVersion: requiredString(input.policyVersion, 'policy version'),
    reasonCode: reasonCode(input.reasonCode),
    occurredAt: timestamp(input.occurredAt, 'occurredAt'),
    evidenceReferences: evidenceReferences(input.evidenceReferences),
    accessClassification: accessClassification(input.accessClassification),
    retentionBasis: requiredString(input.retentionBasis, 'retention basis'),
  };
}

export function createSafetyReport(input: Omit<SafetyReport, 'status'>): SafetyReport {
  assertKnownFields(input, [
    'reportId', 'reporterRef', 'targetRef', 'category', 'policyId', 'policyVersion',
    'reasonCode', 'submittedAt', 'evidenceReferences', 'accessClassification', 'retentionBasis',
  ]);
  return {
    reportId: requiredString(input.reportId, 'report id'),
    reporterRef: requiredString(input.reporterRef, 'reporter reference'),
    targetRef: targetReference(input.targetRef),
    category: requiredString(input.category, 'category'),
    policyId: requiredString(input.policyId, 'policy id'),
    policyVersion: nullableString(input.policyVersion, 'policy version'),
    reasonCode: reasonCode(input.reasonCode),
    status: 'submitted',
    submittedAt: timestamp(input.submittedAt, 'submittedAt'),
    evidenceReferences: evidenceReferences(input.evidenceReferences),
    accessClassification: accessClassification(input.accessClassification),
    retentionBasis: requiredString(input.retentionBasis, 'retention basis'),
  };
}

export function createModerationCase(input: Omit<ModerationCase, 'status' | 'updatedAt'>): ModerationCase {
  assertKnownFields(input, [
    'caseId', 'reportIds', 'openedByRef', 'targetRef', 'policyId', 'policyVersion',
    'reasonCode', 'openedAt', 'evidenceReferences', 'accessClassification', 'retentionBasis',
  ]);
  if (!Array.isArray(input.reportIds) || input.reportIds.length === 0) {
    throw new TypeError('at least one report id is required');
  }
  const reportIds = input.reportIds.map((id) => requiredString(id, 'report id'));
  if (new Set(reportIds).size !== reportIds.length) throw new TypeError('report ids must be unique');
  const openedAt = timestamp(input.openedAt, 'openedAt');
  return {
    caseId: requiredString(input.caseId, 'case id'),
    reportIds,
    openedByRef: requiredString(input.openedByRef, 'opened by reference'),
    targetRef: targetReference(input.targetRef),
    policyId: requiredString(input.policyId, 'policy id'),
    policyVersion: nullableString(input.policyVersion, 'policy version'),
    reasonCode: reasonCode(input.reasonCode),
    status: 'open',
    openedAt,
    updatedAt: openedAt,
    evidenceReferences: evidenceReferences(input.evidenceReferences),
    accessClassification: accessClassification(input.accessClassification),
    retentionBasis: requiredString(input.retentionBasis, 'retention basis'),
  };
}

export function transitionModerationCase(
  moderationCase: ModerationCase,
  nextStatus: ModerationCaseStatus,
  updatedAt: string,
): ModerationCase {
  if (!CASE_TRANSITIONS[moderationCase.status].includes(nextStatus)) {
    throw new Error(`Invalid case transition: ${moderationCase.status} -> ${nextStatus}`);
  }
  return { ...moderationCase, status: nextStatus, updatedAt: timestamp(updatedAt, 'updatedAt') };
}

export function createModerationDecision(input: Omit<ModerationDecision, never>): ModerationDecision {
  assertKnownFields(input, [
    'decisionId', 'caseId', 'actorRef', 'targetRef', 'policyId', 'policyVersion',
    'reasonCode', 'action', 'occurredAt', 'evidenceReferences', 'accessClassification', 'retentionBasis',
  ]);
  if (!['warn', 'limit', 'remove', 'restore', 'dismiss', 'escalate'].includes(input.action)) {
    throw new TypeError('decision action is invalid');
  }
  return {
    decisionId: requiredString(input.decisionId, 'decision id'),
    caseId: requiredString(input.caseId, 'case id'),
    ...validateCommon(input),
    action: input.action,
  };
}

export function createSafetyEnforcement(
  input: Omit<SafetyEnforcement, never>,
  policies: TrustSafetyPolicyRegistry,
): SafetyEnforcement {
  assertKnownFields(input, [
    'enforcementId', 'caseId', 'actorRef', 'targetRef', 'policyId', 'policyVersion',
    'reasonCode', 'action', 'effectiveAt', 'expiresAt', 'evidenceReferences',
    'accessClassification', 'retentionBasis',
  ]);
  if (!['warn', 'limit', 'remove', 'suspend', 'terminate', 'restore'].includes(input.action)) {
    throw new TypeError('enforcement action is invalid');
  }
  const common = validateCommon({
    ...input,
    occurredAt: input.effectiveAt,
  });
  const expiresAt = input.expiresAt === undefined ? undefined : timestamp(input.expiresAt, 'expiresAt');
  if (expiresAt !== undefined && Date.parse(expiresAt) <= Date.parse(common.occurredAt)) {
    throw new TypeError('expiresAt must be later than effectiveAt');
  }
  policies.assertEnforcementAllowed({
    policyId: common.policyId,
    policyVersion: common.policyVersion,
    reasonCode: common.reasonCode,
  });
  return {
    enforcementId: requiredString(input.enforcementId, 'enforcement id'),
    caseId: requiredString(input.caseId, 'case id'),
    ...common,
    action: input.action,
    effectiveAt: common.occurredAt,
    ...(expiresAt === undefined ? {} : { expiresAt }),
  };
}

export function createSafetyAppeal(input: Omit<SafetyAppeal, 'status'>): SafetyAppeal {
  assertKnownFields(input, [
    'appealId', 'caseId', 'appellantRef', 'targetRef', 'policyId', 'policyVersion',
    'reasonCode', 'submittedAt', 'evidenceReferences', 'accessClassification', 'retentionBasis',
  ]);
  return {
    appealId: requiredString(input.appealId, 'appeal id'),
    caseId: requiredString(input.caseId, 'case id'),
    appellantRef: requiredString(input.appellantRef, 'appellant reference'),
    targetRef: targetReference(input.targetRef),
    policyId: requiredString(input.policyId, 'policy id'),
    policyVersion: requiredString(input.policyVersion, 'policy version'),
    reasonCode: reasonCode(input.reasonCode),
    status: 'submitted',
    submittedAt: timestamp(input.submittedAt, 'submittedAt'),
    evidenceReferences: evidenceReferences(input.evidenceReferences),
    accessClassification: accessClassification(input.accessClassification),
    retentionBasis: requiredString(input.retentionBasis, 'retention basis'),
  };
}

export function createSafetyAuditEvent(input: Omit<SafetyAuditEvent, never>): SafetyAuditEvent {
  assertKnownFields(input, [
    'eventId', 'caseId', 'actorRef', 'targetRef', 'policyId', 'policyVersion',
    'reasonCode', 'action', 'occurredAt', 'evidenceReferences', 'accessClassification', 'retentionBasis',
  ]);
  const common = validateCommon(input);
  return {
    eventId: requiredString(input.eventId, 'event id'),
    caseId: requiredString(input.caseId, 'case id'),
    ...common,
    action: requiredString(input.action, 'action'),
  };
}

export function readModerationCase(
  moderationCase: ModerationCase,
  reader: SafetyCaseReader,
): ModerationCaseView | null {
  if (!reader.subjectRef || !reader.assignedCaseIds.includes(moderationCase.caseId)) return null;
  const allowedRoles = CASE_ROLES[moderationCase.accessClassification];
  if (!reader.roles.some((role) => allowedRoles.includes(role))) return null;
  return {
    caseId: moderationCase.caseId,
    targetRef: moderationCase.targetRef,
    policyId: moderationCase.policyId,
    policyVersion: moderationCase.policyVersion,
    reasonCode: moderationCase.reasonCode,
    status: moderationCase.status,
    evidenceReferences: [...moderationCase.evidenceReferences],
    accessClassification: moderationCase.accessClassification,
    retentionBasis: moderationCase.retentionBasis,
  };
}
