import type { SharedImmutableAuditLog } from '../audit/index.js';
import type { ConsentStore } from '../consent/index.js';

export type DataClassification = 'public' | 'internal' | 'personal' | 'sensitive' | 'restricted';
export type DataRightsRequestType = 'export' | 'deletion';

export interface DataAccessInput {
  readonly actorId: string;
  readonly subjectId: string;
  readonly dataType: string;
  readonly category: string;
  readonly recipient: string;
  readonly purpose: string;
  readonly channel: 'in_app' | 'sms' | 'email' | 'api' | 'whatsapp' | 'push';
  readonly classification: DataClassification;
}

export interface DataRetentionPolicy {
  readonly policyId: string;
  readonly category: string;
  readonly classification: DataClassification;
  readonly retentionDays: number;
  readonly policyVersion: string;
  readonly retentionBasis: string;
  readonly approvalReference: string;
  readonly configuredBy: string;
  readonly action: 'archive';
  readonly configuredAt: string;
}

export interface DataRightsRequest {
  readonly requestId: string;
  readonly subjectId: string;
  readonly requesterId: string;
  readonly requestType: DataRightsRequestType;
  readonly status: 'unconfigured';
  readonly createdAt: string;
}

export type DataGovernanceAuthorizationRequest =
  | {
      readonly operation: 'access_data';
      readonly actorId: string;
      readonly subjectId: string;
      readonly dataType: string;
      readonly category: string;
      readonly recipient: string;
      readonly purpose: string;
      readonly channel: DataAccessInput['channel'];
      readonly classification: DataClassification;
    }
  | {
      readonly operation: 'configure_retention';
      readonly actorId: string;
      readonly category: string;
      readonly classification: DataClassification;
      readonly policyVersion: string;
      readonly approvalReference: string;
    }
  | { readonly operation: 'request_data_rights'; readonly actorId: string; readonly subjectId: string; readonly requestType: DataRightsRequestType };

export interface DataGovernanceOptions {
  readonly authorize: (request: DataGovernanceAuthorizationRequest) => boolean | Promise<boolean>;
  readonly consentStore: Pick<ConsentStore, 'checkConsent'>;
  readonly auditLog: Pick<SharedImmutableAuditLog, 'append' | 'configureRetention'>;
  readonly saveRetentionPolicy: (policy: DataRetentionPolicy) => void | Promise<void>;
  readonly saveDataRightsRequest: (request: DataRightsRequest) => void | Promise<void>;
}

export interface DataAccessDecision {
  readonly status: 'allowed' | 'denied';
  readonly reason: string;
}

export function isConsentRequired(classification: DataClassification): boolean {
  return classification === 'personal' || classification === 'sensitive' || classification === 'restricted';
}

export class DataGovernanceService {
  private readonly options: DataGovernanceOptions;

  constructor(options: DataGovernanceOptions) {
    this.options = options;
  }

  async authorizeDataAccess(input: DataAccessInput, now = new Date().toISOString()): Promise<DataAccessDecision> {
    this.validateAccessInput(input);
    const checkedAt = new Date(now);
    if (!Number.isFinite(checkedAt.getTime())) throw new TypeError('Data access check time is invalid');
    const authorized = await this.options.authorize({
      operation: 'access_data',
      actorId: input.actorId,
      subjectId: input.subjectId,
      dataType: input.dataType,
      category: input.category,
      recipient: input.recipient,
      purpose: input.purpose,
      channel: input.channel,
      classification: input.classification,
    });
    if (!authorized) {
      this.recordAudit(input.actorId, input.subjectId, 'data.access.denied', checkedAt.toISOString(), {
        classification: input.classification,
        reason: 'authorization',
      });
      return Object.freeze({ status: 'denied', reason: 'Requester is not authorized for this data' });
    }

    if (isConsentRequired(input.classification)) {
      const consent = this.options.consentStore.checkConsent(input.subjectId, {
        category: input.category,
        grantedToId: input.recipient,
        dataType: input.dataType,
        purpose: input.purpose,
        channel: input.channel,
      }, checkedAt);
      if (!consent.granted) {
        this.recordAudit(input.actorId, input.subjectId, 'data.access.denied', checkedAt.toISOString(), {
          classification: input.classification,
          reason: 'consent',
        });
        return Object.freeze({ status: 'denied', reason: consent.reason });
      }
    }

    this.recordAudit(input.actorId, input.subjectId, 'data.access.allowed', checkedAt.toISOString(), {
      classification: input.classification,
    });
    return Object.freeze({ status: 'allowed', reason: 'Authorization and applicable consent checks passed' });
  }

  async configureRetentionPolicy(input: {
    readonly actorId: string;
    readonly category: string;
    readonly classification: DataClassification;
    readonly retentionDays: number;
    readonly policyVersion: string;
    readonly retentionBasis: string;
    readonly approvalReference: string;
  }, now = new Date().toISOString()): Promise<DataRetentionPolicy> {
    if (!input.actorId.trim() || !input.category.trim() || !input.policyVersion.trim() ||
      !input.retentionBasis.trim() || !input.approvalReference.trim()) {
      throw new TypeError('Actor, category, policy version, basis and approval reference are required');
    }
    if (!this.isClassification(input.classification)) throw new TypeError('Data classification is invalid');
    if (!Number.isSafeInteger(input.retentionDays) || input.retentionDays < 1) {
      throw new RangeError('Retention period must be a positive whole number of days');
    }
    const checkedAt = new Date(now);
    if (!Number.isFinite(checkedAt.getTime())) throw new TypeError('Retention policy time is invalid');
    if (!await this.options.authorize({
      operation: 'configure_retention',
      actorId: input.actorId,
      category: input.category,
      classification: input.classification,
      policyVersion: input.policyVersion,
      approvalReference: input.approvalReference,
    })) {
      this.recordAudit(input.actorId, input.category, 'retention.policy.denied', checkedAt.toISOString());
      throw new TypeError('Unauthorized retention policy change');
    }

    const policy: DataRetentionPolicy = Object.freeze({
      policyId: crypto.randomUUID(),
      category: input.category,
      classification: input.classification,
      retentionDays: input.retentionDays,
      policyVersion: input.policyVersion,
      retentionBasis: input.retentionBasis,
      approvalReference: input.approvalReference,
      configuredBy: input.actorId,
      action: 'archive',
      configuredAt: checkedAt.toISOString(),
    });
    await this.options.saveRetentionPolicy(policy);
    this.options.auditLog.configureRetention(input.category, input.retentionDays, 'archive');
    this.recordAudit(input.actorId, input.category, 'retention.policy.configured', checkedAt.toISOString(), {
      classification: input.classification,
      policyVersion: input.policyVersion,
      action: policy.action,
    });
    return policy;
  }

  async requestDataRights(input: {
    readonly requesterId: string;
    readonly subjectId: string;
    readonly requestType: DataRightsRequestType;
  }, now = new Date().toISOString()): Promise<DataRightsRequest> {
    if (!input.requesterId.trim() || !input.subjectId.trim()) throw new TypeError('Requester and subject are required');
    if (input.requestType !== 'export' && input.requestType !== 'deletion') throw new TypeError('Data rights request type is invalid');
    const checkedAt = new Date(now);
    if (!Number.isFinite(checkedAt.getTime())) throw new TypeError('Data rights request time is invalid');
    const authorized = input.requesterId === input.subjectId || await this.options.authorize({
      operation: 'request_data_rights',
      actorId: input.requesterId,
      subjectId: input.subjectId,
      requestType: input.requestType,
    });
    if (!authorized) {
      this.recordAudit(input.requesterId, input.subjectId, 'data.rights_request.denied', checkedAt.toISOString());
      throw new TypeError('Unauthorized data rights request');
    }

    const request: DataRightsRequest = Object.freeze({
      requestId: crypto.randomUUID(),
      subjectId: input.subjectId,
      requesterId: input.requesterId,
      requestType: input.requestType,
      status: 'unconfigured',
      createdAt: checkedAt.toISOString(),
    });
    await this.options.saveDataRightsRequest(request);
    this.recordAudit(input.requesterId, request.requestId, 'data.rights_request.unconfigured', checkedAt.toISOString(), {
      requestType: request.requestType,
    });
    return request;
  }

  private validateAccessInput(input: DataAccessInput): void {
    if (!input.actorId.trim() || !input.subjectId.trim() || !input.dataType.trim() ||
      !input.category.trim() || !input.recipient.trim() || !input.purpose.trim()) {
      throw new TypeError('Actor, subject, data, category, recipient and purpose are required');
    }
    if (!this.isClassification(input.classification)) throw new TypeError('Data classification is invalid');
    if (!['in_app', 'sms', 'email', 'api', 'whatsapp', 'push'].includes(input.channel)) {
      throw new TypeError('Data access channel is invalid');
    }
  }

  private isClassification(value: unknown): value is DataClassification {
    return typeof value === 'string' && ['public', 'internal', 'personal', 'sensitive', 'restricted'].includes(value);
  }

  private recordAudit(
    actorId: string,
    entityId: string,
    action: string,
    createdAt: string,
    metadata: Readonly<Record<string, unknown>> = {},
  ): void {
    this.options.auditLog.append({
      logId: crypto.randomUUID(),
      actorId,
      actorType: 'user',
      action,
      entityType: 'data-governance',
      entityId,
      category: 'data-governance',
      changes: {},
      userAgent: 'not-captured',
      metadata,
      createdAt,
    });
  }
}

export function createDataGovernanceHookContracts(): Readonly<{
  access: 'authorization-and-consent-gated';
  retention: 'archive-only';
  dataRights: 'status-aware';
}> {
  return Object.freeze({
    access: 'authorization-and-consent-gated',
    retention: 'archive-only',
    dataRights: 'status-aware',
  });
}
