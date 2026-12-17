import type { SharedImmutableAuditLog } from '../audit/index.js';
import type { NotificationStore } from '../notifications/index.js';

export type OrganizationVerificationStatus = 'verified' | 'rejected' | 'expired' | 'unconfigured';
export type StepUpStatus = 'verified' | 'consumed' | 'expired' | 'rejected' | 'unconfigured';
export type PendingSensitiveChangeStatus = 'pending_approval' | 'approved' | 'applying' | 'applied' | 'rejected';
export type OldContactNotificationStatus = 'queued' | 'unconfigured' | 'failed';

export interface OrganizationVerification {
  readonly verificationId: string;
  readonly organizationId: string;
  readonly status: OrganizationVerificationStatus;
  readonly verifierSubjectId: string;
  readonly evidenceReference?: string;
  readonly provider?: string;
  readonly verifiedAt?: string;
  readonly expiresAt?: string;
  readonly createdAt: string;
}

export interface StepUpChallenge {
  readonly stepUpId: string;
  readonly subjectId: string;
  readonly actorId: string;
  readonly action: string;
  readonly status: StepUpStatus;
  readonly provider?: string;
  readonly createdAt: string;
  readonly expiresAt?: string;
  readonly consumedAt?: string;
}

export interface PendingSensitiveChange {
  readonly changeId: string;
  readonly subjectId: string;
  readonly requesterId: string;
  readonly action: string;
  readonly changeReference: string;
  readonly status: PendingSensitiveChangeStatus;
  readonly notificationStatus: OldContactNotificationStatus;
  readonly notificationId?: string;
  readonly approverId?: string;
  readonly createdAt: string;
  readonly approvedAt?: string;
  readonly appliedAt?: string;
}

export type OldContactNotificationResult =
  | { readonly status: 'queued'; readonly notificationId: string }
  | { readonly status: 'unconfigured' };

export interface OldContactNotificationAdapter {
  queue(input: {
    readonly changeId: string;
    readonly subjectId: string;
    readonly action: string;
    readonly createdAt: string;
  }): Promise<OldContactNotificationResult>;
}

export type SecurityVaultAuditAction =
  | 'security.organization_verification.denied'
  | 'security.organization_verification.unconfigured'
  | 'security.organization_verification.rejected'
  | 'security.organization_verification.verified'
  | 'security.organization_verification.failed'
  | 'security.organization_verification.expired'
  | 'security.step_up.denied'
  | 'security.step_up.unconfigured'
  | 'security.step_up.rejected'
  | 'security.step_up.verified'
  | 'security.step_up.failed'
  | 'security.step_up.expired'
  | 'security.step_up.consumed'
  | 'security.sensitive_change.requested'
  | 'security.sensitive_change.denied'
  | 'security.sensitive_change.approved'
  | 'security.sensitive_change.applied'
  | 'security.sensitive_change.rejected'
  | 'security.sensitive_change.failed'
  | 'security.old_contact_notification.queued'
  | 'security.old_contact_notification.unconfigured'
  | 'security.old_contact_notification.failed';

export interface SecurityVaultAuditEvent {
  readonly action: SecurityVaultAuditAction;
  readonly actorId: string;
  readonly targetId: string;
  readonly occurredAt: string;
}

export type SecurityVaultRecord =
  | { readonly kind: 'organization_verification'; readonly record: OrganizationVerification }
  | { readonly kind: 'step_up'; readonly record: StepUpChallenge }
  | { readonly kind: 'sensitive_change'; readonly record: PendingSensitiveChange };

export interface SecurityVaultRecordStore {
  save(record: SecurityVaultRecord): void | Promise<void>;
  getStepUp(stepUpId: string): StepUpChallenge | undefined | Promise<StepUpChallenge | undefined>;
  getOrganizationVerification(verificationId: string): OrganizationVerification | undefined | Promise<OrganizationVerification | undefined>;
  getSensitiveChange(changeId: string): PendingSensitiveChange | undefined | Promise<PendingSensitiveChange | undefined>;
  transitionSensitiveChange(input: {
    readonly changeId: string;
    readonly expectedStatus: PendingSensitiveChangeStatus;
    readonly status: PendingSensitiveChangeStatus;
    readonly approverId?: string;
    readonly approvedAt?: string;
    readonly appliedAt?: string;
  }): PendingSensitiveChange | undefined | Promise<PendingSensitiveChange | undefined>;
  consumeStepUp(input: {
    readonly stepUpId: string;
    readonly actorId: string;
    readonly subjectId: string;
    readonly action: string;
    readonly now: string;
  }): StepUpChallenge | undefined | Promise<StepUpChallenge | undefined>;
}

export type SecurityAuthorizationRequest =
  | { readonly operation: 'verify_organization'; readonly actorId: string; readonly organizationId: string }
  | { readonly operation: 'sensitive_change'; readonly actorId: string; readonly subjectId: string; readonly action: string }
  | { readonly operation: 'approve_sensitive_change'; readonly actorId: string; readonly subjectId: string; readonly action: string }
  | { readonly operation: 'apply_sensitive_change'; readonly actorId: string; readonly subjectId: string; readonly action: string };

export type StepUpProviderResult =
  | { readonly status: 'verified'; readonly providerReference: string; readonly provider: string }
  | { readonly status: 'rejected'; readonly reason: string }
  | { readonly status: 'unconfigured'; readonly reason: string };

export interface StepUpProvider {
  verify(input: { readonly subjectId: string; readonly action: string }): Promise<StepUpProviderResult>;
}

export type OrganizationVerifierResult =
  | { readonly status: 'verified'; readonly evidenceReference: string; readonly provider: string; readonly expiresAt?: string }
  | { readonly status: 'rejected'; readonly reason: string }
  | { readonly status: 'unconfigured'; readonly reason: string };

export interface OrganizationVerifier {
  verify(input: { readonly organizationId: string; readonly evidenceReference: string }): Promise<OrganizationVerifierResult>;
}

export interface SecurityVaultOptions {
  readonly authorize: (request: SecurityAuthorizationRequest) => boolean | Promise<boolean>;
  readonly recordAudit: (event: SecurityVaultAuditEvent) => void | Promise<void>;
  readonly store: SecurityVaultRecordStore;
  readonly oldContactNotifications?: OldContactNotificationAdapter;
  readonly allowDirectSensitiveChange?: (action: string) => boolean;
  readonly stepUpProvider?: StepUpProvider;
  readonly organizationVerifier?: OrganizationVerifier;
}

export function createSecurityVaultAuditAdapter(auditLog: Pick<SharedImmutableAuditLog, 'append'>): (event: SecurityVaultAuditEvent) => void {
  return (event) => {
    auditLog.append({
      logId: crypto.randomUUID(),
      actorId: event.actorId,
      actorType: 'user',
      action: event.action,
      entityType: 'security-vault',
      entityId: event.targetId,
      category: 'security-vault',
      changes: {},
      userAgent: 'not-captured',
      metadata: {},
      createdAt: event.occurredAt,
    });
  };
}

export function createSecurityVaultOldContactNotificationAdapter(
  notifications: Pick<NotificationStore, 'notify'>,
  resolveOldContactUserId: (subjectId: string) => string | undefined | Promise<string | undefined>,
): OldContactNotificationAdapter {
  return Object.freeze({
    async queue(input: Parameters<OldContactNotificationAdapter['queue']>[0]) {
      const oldContactUserId = await resolveOldContactUserId(input.subjectId);
      if (!oldContactUserId?.trim()) return Object.freeze({ status: 'unconfigured' });
      const notification = notifications.notify(oldContactUserId, {
        type: 'security_alert',
        priority: 'high',
        payload: {
          category: 'system',
          title: 'Sensitive account change requested',
          body: 'A sensitive change to this account is awaiting approval. If you did not request it, contact support.',
          deepLink: '/security-vault',
          icon: 'shield',
          metadata: { securityChangeId: input.changeId },
        },
      }, input.changeId, input.createdAt);
      return Object.freeze({ status: 'queued', notificationId: notification.notificationId });
    },
  });
}

export class SecurityVaultService {
  private readonly options: SecurityVaultOptions;

  constructor(options: SecurityVaultOptions) {
    this.options = options;
  }

  async requestStepUp(input: {
    readonly actorId: string;
    readonly subjectId: string;
    readonly action: string;
  }, now = new Date().toISOString()): Promise<StepUpChallenge> {
    this.validateIdentity(input.actorId, input.subjectId, input.action, now);
    const checkedAt = new Date(now);
    const auditBase = { actorId: input.actorId, targetId: input.subjectId, occurredAt: checkedAt.toISOString() };
    if (!await this.options.authorize({ operation: 'sensitive_change', ...input })) {
      await this.options.recordAudit({ ...auditBase, action: 'security.step_up.denied' });
      throw new TypeError('Unauthorized sensitive account change');
    }

    const stepUpId = crypto.randomUUID();
    if (!this.options.stepUpProvider) {
      const challenge = Object.freeze({
        stepUpId,
        ...input,
        status: 'unconfigured' as const,
        createdAt: checkedAt.toISOString(),
      });
      await this.options.store.save({ kind: 'step_up', record: challenge });
      await this.options.recordAudit({ ...auditBase, action: 'security.step_up.unconfigured' });
      return challenge;
    }

    let result: StepUpProviderResult;
    try {
      result = await this.options.stepUpProvider.verify({ subjectId: input.subjectId, action: input.action });
    } catch (error) {
      return this.auditFailure({ ...auditBase, action: 'security.step_up.failed' }, error);
    }
    if (result.status === 'unconfigured') {
      const challenge = Object.freeze({ stepUpId, ...input, status: 'unconfigured' as const, createdAt: checkedAt.toISOString() });
      await this.options.store.save({ kind: 'step_up', record: challenge });
      await this.options.recordAudit({ ...auditBase, action: 'security.step_up.unconfigured' });
      return challenge;
    }
    if (result.status === 'rejected') {
      const challenge = Object.freeze({ stepUpId, ...input, status: 'rejected' as const, createdAt: checkedAt.toISOString() });
      await this.options.store.save({ kind: 'step_up', record: challenge });
      await this.options.recordAudit({ ...auditBase, action: 'security.step_up.rejected' });
      return challenge;
    }
    if (!result.providerReference.trim() || !result.provider.trim()) {
      return this.auditFailure({ ...auditBase, action: 'security.step_up.failed' }, new TypeError('Step-up provider returned incomplete verification evidence'));
    }

    const challenge = Object.freeze({
      stepUpId,
      ...input,
      status: 'verified' as const,
      provider: result.provider,
      createdAt: checkedAt.toISOString(),
      expiresAt: new Date(checkedAt.getTime() + 5 * 60 * 1000).toISOString(),
    });
    await this.options.store.save({ kind: 'step_up', record: challenge });
    await this.options.recordAudit({ ...auditBase, action: 'security.step_up.verified' });
    return challenge;
  }

  async applySensitiveChange(
    input: { readonly actorId: string; readonly subjectId: string; readonly action: string; readonly stepUpId: string },
    apply: () => void | Promise<void>,
    now = new Date().toISOString(),
  ): Promise<void> {
    this.validateIdentity(input.actorId, input.subjectId, input.action, now);
    if (!input.stepUpId.trim()) throw new TypeError('Step-up challenge id is required');
    const checkedAt = new Date(now);
    const auditBase = { actorId: input.actorId, targetId: input.subjectId, occurredAt: checkedAt.toISOString() };
    if (!await this.options.authorize({
      operation: 'sensitive_change',
      actorId: input.actorId,
      subjectId: input.subjectId,
      action: input.action,
    })) {
      await this.options.recordAudit({ ...auditBase, action: 'security.step_up.denied' });
      throw new TypeError('Unauthorized sensitive account change');
    }
    if (!this.options.allowDirectSensitiveChange?.(input.action)) {
      await this.options.recordAudit({ ...auditBase, action: 'security.sensitive_change.denied' });
      throw new TypeError('Sensitive account change requires the pending restricted-approval workflow');
    }

    const challenge = await this.options.store.getStepUp(input.stepUpId);
    if (!challenge || challenge.actorId !== input.actorId || challenge.subjectId !== input.subjectId || challenge.action !== input.action) {
      await this.options.recordAudit({ ...auditBase, action: 'security.step_up.denied' });
      throw new TypeError('Step-up challenge does not authorize this change');
    }
    const challengeExpiry = challenge.expiresAt ? Date.parse(challenge.expiresAt) : Number.NaN;
    if (challenge.status !== 'verified' || !Number.isFinite(challengeExpiry) || challengeExpiry <= checkedAt.getTime()) {
      if (challenge.status === 'verified') {
        const expired = Object.freeze({ ...challenge, status: 'expired' as const });
        await this.options.store.save({ kind: 'step_up', record: expired });
        await this.options.recordAudit({ ...auditBase, action: 'security.step_up.expired' });
      } else {
        await this.options.recordAudit({ ...auditBase, action: 'security.step_up.denied' });
      }
      throw new TypeError('Step-up challenge is invalid, expired or already used');
    }

    const consumed = await this.options.store.consumeStepUp({
      stepUpId: input.stepUpId,
      actorId: input.actorId,
      subjectId: input.subjectId,
      action: input.action,
      now: checkedAt.toISOString(),
    });
    if (!consumed) {
      await this.options.recordAudit({ ...auditBase, action: 'security.step_up.denied' });
      throw new TypeError('Step-up challenge is invalid, expired or already used');
    }
    await this.options.recordAudit({ ...auditBase, action: 'security.step_up.consumed' });
    try {
      await apply();
    } catch (error) {
      return this.auditFailure({ ...auditBase, action: 'security.sensitive_change.failed' }, error);
    }
  }

  async requestSensitiveChange(
    input: {
      readonly actorId: string;
      readonly subjectId: string;
      readonly action: string;
      readonly changeReference: string;
      readonly stepUpId: string;
    },
    now = new Date().toISOString(),
  ): Promise<PendingSensitiveChange> {
    this.validateIdentity(input.actorId, input.subjectId, input.action, now);
    if (!/^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/.test(input.changeReference) || !input.stepUpId.trim()) {
      throw new TypeError('Opaque change reference and step-up challenge id are required');
    }
    const checkedAt = new Date(now);
    const auditBase = { actorId: input.actorId, targetId: input.subjectId, occurredAt: checkedAt.toISOString() };
    const request = {
      operation: 'sensitive_change' as const,
      actorId: input.actorId,
      subjectId: input.subjectId,
      action: input.action,
    };
    if (!await this.options.authorize(request)) {
      await this.options.recordAudit({ ...auditBase, action: 'security.step_up.denied' });
      throw new TypeError('Unauthorized sensitive account change');
    }
    const challenge = await this.options.store.getStepUp(input.stepUpId);
    const challengeExpiry = challenge?.expiresAt ? Date.parse(challenge.expiresAt) : Number.NaN;
    if (challenge?.status === 'verified' && Number.isFinite(challengeExpiry) && challengeExpiry <= checkedAt.getTime()) {
      await this.options.store.save({ kind: 'step_up', record: Object.freeze({ ...challenge, status: 'expired' }) });
      await this.options.recordAudit({ ...auditBase, action: 'security.step_up.expired' });
      throw new TypeError('Step-up challenge is invalid, expired or already used');
    }
    if (!challenge || challenge.status !== 'verified' || challenge.actorId !== input.actorId ||
      challenge.subjectId !== input.subjectId || challenge.action !== input.action ||
      !Number.isFinite(challengeExpiry) || challengeExpiry <= checkedAt.getTime()) {
      await this.options.recordAudit({ ...auditBase, action: 'security.step_up.denied' });
      throw new TypeError('Step-up challenge is invalid, expired or already used');
    }
    const consumed = await this.options.store.consumeStepUp({
      stepUpId: input.stepUpId,
      actorId: input.actorId,
      subjectId: input.subjectId,
      action: input.action,
      now: checkedAt.toISOString(),
    });
    if (!consumed) {
      await this.options.recordAudit({ ...auditBase, action: 'security.step_up.denied' });
      throw new TypeError('Step-up challenge is invalid, expired or already used');
    }

    const change: PendingSensitiveChange = Object.freeze({
      changeId: crypto.randomUUID(),
      subjectId: input.subjectId,
      requesterId: input.actorId,
      action: input.action,
      changeReference: input.changeReference,
      status: 'pending_approval',
      notificationStatus: 'unconfigured',
      createdAt: checkedAt.toISOString(),
    });
    try {
      await this.options.store.save({ kind: 'sensitive_change', record: change });
    } catch (error) {
      return this.auditFailure({ ...auditBase, action: 'security.sensitive_change.failed' }, error);
    }
    await this.options.recordAudit({ ...auditBase, action: 'security.sensitive_change.requested' });
    return this.queueOldContactNotification(change, checkedAt.toISOString(), auditBase);
  }

  async retryOldContactNotification(
    input: { readonly actorId: string; readonly changeId: string },
    now = new Date().toISOString(),
  ): Promise<PendingSensitiveChange> {
    if (!input.actorId.trim() || !input.changeId.trim()) throw new TypeError('Actor and sensitive change ids are required');
    const checkedAt = new Date(now);
    if (!Number.isFinite(checkedAt.getTime())) throw new TypeError('Sensitive change time is invalid');
    const change = await this.options.store.getSensitiveChange(input.changeId);
    if (!change || change.requesterId !== input.actorId) throw new TypeError('Sensitive change not found or not owned by requester');
    if (change.status !== 'pending_approval' || change.notificationStatus === 'queued') {
      throw new TypeError('Old-contact notification cannot be retried in this state');
    }
    if (!await this.options.authorize({
      operation: 'sensitive_change',
      actorId: input.actorId,
      subjectId: change.subjectId,
      action: change.action,
    })) {
      await this.options.recordAudit({
        actorId: input.actorId,
        targetId: change.subjectId,
        action: 'security.sensitive_change.denied',
        occurredAt: checkedAt.toISOString(),
      });
      throw new TypeError('Unauthorized sensitive account change');
    }
    return this.queueOldContactNotification(change, checkedAt.toISOString(), {
      actorId: input.actorId,
      targetId: change.subjectId,
      occurredAt: checkedAt.toISOString(),
    });
  }

  async approveSensitiveChange(
    input: { readonly actorId: string; readonly changeId: string; readonly stepUpId: string },
    now = new Date().toISOString(),
  ): Promise<PendingSensitiveChange> {
    if (!input.actorId.trim() || !input.changeId.trim() || !input.stepUpId.trim()) {
      throw new TypeError('Approver, change and step-up ids are required');
    }
    const checkedAt = new Date(now);
    if (!Number.isFinite(checkedAt.getTime())) throw new TypeError('Sensitive change time is invalid');
    const change = await this.options.store.getSensitiveChange(input.changeId);
    const auditBase = {
      actorId: input.actorId,
      targetId: change?.subjectId ?? input.changeId,
      occurredAt: checkedAt.toISOString(),
    };
    if (!change || change.status !== 'pending_approval' || change.notificationStatus !== 'queued' ||
      change.requesterId === input.actorId) {
      await this.options.recordAudit({ ...auditBase, action: 'security.sensitive_change.denied' });
      throw new TypeError('Sensitive change is unavailable for restricted approval');
    }
    if (!await this.options.authorize({
      operation: 'approve_sensitive_change',
      actorId: input.actorId,
      subjectId: change.subjectId,
      action: change.action,
    })) {
      await this.options.recordAudit({ ...auditBase, action: 'security.sensitive_change.denied' });
      throw new TypeError('Unauthorized sensitive change approver');
    }
    const approvalAction = `approve-sensitive-change:${change.action}`;
    const challenge = await this.options.store.getStepUp(input.stepUpId);
    const challengeExpiry = challenge?.expiresAt ? Date.parse(challenge.expiresAt) : Number.NaN;
    if (challenge?.status === 'verified' && Number.isFinite(challengeExpiry) && challengeExpiry <= checkedAt.getTime()) {
      await this.options.store.save({ kind: 'step_up', record: Object.freeze({ ...challenge, status: 'expired' }) });
      await this.options.recordAudit({ ...auditBase, action: 'security.step_up.expired' });
      throw new TypeError('Approver step-up challenge is invalid, expired or already used');
    }
    if (!challenge || challenge.status !== 'verified' || challenge.actorId !== input.actorId ||
      challenge.subjectId !== change.subjectId || challenge.action !== approvalAction ||
      !Number.isFinite(challengeExpiry) || challengeExpiry <= checkedAt.getTime()) {
      await this.options.recordAudit({ ...auditBase, action: 'security.step_up.denied' });
      throw new TypeError('Approver step-up challenge is invalid, expired or already used');
    }
    const consumed = await this.options.store.consumeStepUp({
      stepUpId: input.stepUpId,
      actorId: input.actorId,
      subjectId: change.subjectId,
      action: approvalAction,
      now: checkedAt.toISOString(),
    });
    if (!consumed) {
      await this.options.recordAudit({ ...auditBase, action: 'security.step_up.denied' });
      throw new TypeError('Approver step-up challenge is invalid, expired or already used');
    }
    const approved = await this.options.store.transitionSensitiveChange({
      changeId: change.changeId,
      expectedStatus: 'pending_approval',
      status: 'approved',
      approverId: input.actorId,
      approvedAt: checkedAt.toISOString(),
    });
    if (!approved) {
      await this.options.recordAudit({ ...auditBase, action: 'security.sensitive_change.denied' });
      throw new TypeError('Sensitive change was already decided');
    }
    await this.options.recordAudit({ ...auditBase, action: 'security.sensitive_change.approved' });
    return approved;
  }

  async applyApprovedSensitiveChange(
    input: { readonly actorId: string; readonly changeId: string },
    apply: (change: PendingSensitiveChange) => void | Promise<void>,
    now = new Date().toISOString(),
  ): Promise<PendingSensitiveChange> {
    if (!input.actorId.trim() || !input.changeId.trim()) throw new TypeError('Actor and sensitive change ids are required');
    if (typeof apply !== 'function') throw new TypeError('Sensitive change application callback is required');
    const checkedAt = new Date(now);
    if (!Number.isFinite(checkedAt.getTime())) throw new TypeError('Sensitive change time is invalid');
    const change = await this.options.store.getSensitiveChange(input.changeId);
    if (!change || change.status !== 'approved' || change.approverId !== input.actorId) {
      throw new TypeError('Only the restricted approver may apply an approved change');
    }
    if (!await this.options.authorize({
      operation: 'apply_sensitive_change',
      actorId: input.actorId,
      subjectId: change.subjectId,
      action: change.action,
    })) throw new TypeError('Unauthorized sensitive change application');

    const applying = await this.options.store.transitionSensitiveChange({
      changeId: change.changeId,
      expectedStatus: 'approved',
      status: 'applying',
    });
    if (!applying) throw new TypeError('Sensitive change is already being applied or is no longer approved');
    try {
      await apply(applying);
    } catch (error) {
      const restored = await this.options.store.transitionSensitiveChange({
        changeId: change.changeId,
        expectedStatus: 'applying',
        status: 'approved',
      });
      if (!restored) {
        return this.auditFailure({
          actorId: input.actorId,
          targetId: change.subjectId,
          action: 'security.sensitive_change.failed',
          occurredAt: checkedAt.toISOString(),
        }, new AggregateError([error, new Error('Failed to restore approved sensitive change for retry')]));
      }
      return this.auditFailure({
        actorId: input.actorId,
        targetId: change.subjectId,
        action: 'security.sensitive_change.failed',
        occurredAt: checkedAt.toISOString(),
      }, error);
    }
    const applied = await this.options.store.transitionSensitiveChange({
      changeId: change.changeId,
      expectedStatus: 'applying',
      status: 'applied',
      appliedAt: checkedAt.toISOString(),
    });
    if (!applied) throw new Error('Sensitive change was applied but its final state could not be recorded');
    await this.options.recordAudit({
      actorId: input.actorId,
      targetId: change.subjectId,
      action: 'security.sensitive_change.applied',
      occurredAt: checkedAt.toISOString(),
    });
    return applied;
  }

  async verifyOrganization(input: {
    readonly organizationId: string;
    readonly actorId: string;
    readonly evidenceReference: string;
  }, now = new Date().toISOString()): Promise<OrganizationVerification> {
    if (!input.organizationId.trim() || !input.actorId.trim() || !input.evidenceReference.trim()) {
      throw new TypeError('Organization, verifier and evidence reference are required');
    }
    const checkedAt = new Date(now);
    if (!Number.isFinite(checkedAt.getTime())) throw new TypeError('Verification time is invalid');
    const auditBase = { actorId: input.actorId, targetId: input.organizationId, occurredAt: checkedAt.toISOString() };
    if (!await this.options.authorize({
      operation: 'verify_organization',
      actorId: input.actorId,
      organizationId: input.organizationId,
    })) {
      await this.options.recordAudit({ ...auditBase, action: 'security.organization_verification.denied' });
      throw new TypeError('Unauthorized organization verifier');
    }

    const verificationId = crypto.randomUUID();
    const base = {
      verificationId,
      organizationId: input.organizationId,
      verifierSubjectId: input.actorId,
      createdAt: checkedAt.toISOString(),
    };
    if (!this.options.organizationVerifier) {
      return this.saveVerification(Object.freeze({ ...base, status: 'unconfigured' }), auditBase, 'security.organization_verification.unconfigured');
    }

    let result: OrganizationVerifierResult;
    try {
      result = await this.options.organizationVerifier.verify({
        organizationId: input.organizationId,
        evidenceReference: input.evidenceReference,
      });
    } catch (error) {
      return this.auditFailure({ ...auditBase, action: 'security.organization_verification.failed' }, error);
    }
    if (result.status === 'unconfigured') {
      return this.saveVerification(Object.freeze({ ...base, status: 'unconfigured' }), auditBase, 'security.organization_verification.unconfigured');
    }
    if (result.status === 'rejected') {
      return this.saveVerification(Object.freeze({ ...base, status: 'rejected' }), auditBase, 'security.organization_verification.rejected');
    }
    if (!result.evidenceReference.trim() || !result.provider.trim()) {
      return this.auditFailure(
        { ...auditBase, action: 'security.organization_verification.failed' },
        new TypeError('Organization verifier returned incomplete evidence'),
      );
    }
    if (result.expiresAt && !Number.isFinite(Date.parse(result.expiresAt))) {
      return this.auditFailure(
        { ...auditBase, action: 'security.organization_verification.failed' },
        new TypeError('Organization verifier returned an invalid expiry'),
      );
    }
    if (result.expiresAt && Date.parse(result.expiresAt) <= checkedAt.getTime()) {
      return this.saveVerification(Object.freeze({ ...base, status: 'expired', provider: result.provider, expiresAt: result.expiresAt }), auditBase, 'security.organization_verification.expired');
    }

    return this.saveVerification(Object.freeze({
      ...base,
      status: 'verified',
      provider: result.provider,
      evidenceReference: result.evidenceReference,
      verifiedAt: checkedAt.toISOString(),
      ...(result.expiresAt ? { expiresAt: result.expiresAt } : {}),
    }), auditBase, 'security.organization_verification.verified');
  }

  async getOrganizationVerification(verificationId: string, requesterId: string, now = new Date().toISOString()): Promise<OrganizationVerification | undefined> {
    if (!verificationId.trim() || !requesterId.trim()) throw new TypeError('Verification and requester ids are required');
    const record = await this.options.store.getOrganizationVerification(verificationId);
    if (!record || record.verifierSubjectId !== requesterId) return undefined;
    const checkedAt = new Date(now);
    if (!Number.isFinite(checkedAt.getTime())) throw new TypeError('Verification check time is invalid');
    if (record.status === 'verified' && record.expiresAt && Date.parse(record.expiresAt) <= checkedAt.getTime()) {
      const expired = Object.freeze({ ...record, status: 'expired' as const });
      await this.options.store.save({ kind: 'organization_verification', record: expired });
      await this.options.recordAudit({
        actorId: requesterId,
        targetId: record.organizationId,
        action: 'security.organization_verification.expired',
        occurredAt: checkedAt.toISOString(),
      });
      return expired;
    }
    return record;
  }

  private validateIdentity(actorId: string, subjectId: string, action: string, now: string): void {
    if (!actorId.trim() || !subjectId.trim() || !action.trim()) throw new TypeError('Actor, subject and sensitive action are required');
    if (!Number.isFinite(new Date(now).getTime())) throw new TypeError('Step-up time is invalid');
  }

  private async queueOldContactNotification(
    change: PendingSensitiveChange,
    now: string,
    auditBase: Omit<SecurityVaultAuditEvent, 'action'>,
  ): Promise<PendingSensitiveChange> {
    if (!this.options.oldContactNotifications) {
      await this.options.recordAudit({ ...auditBase, action: 'security.old_contact_notification.unconfigured' });
      return change;
    }

    let result: OldContactNotificationResult;
    try {
      result = await this.options.oldContactNotifications.queue({
        changeId: change.changeId,
        subjectId: change.subjectId,
        action: change.action,
        createdAt: now,
      });
    } catch (error) {
      const failed = Object.freeze({ ...change, notificationStatus: 'failed' as const });
      await this.options.store.save({ kind: 'sensitive_change', record: failed });
      return this.auditFailure({ ...auditBase, action: 'security.old_contact_notification.failed' }, error);
    }
    if (result.status === 'unconfigured') {
      const unconfigured = Object.freeze({ ...change, notificationStatus: 'unconfigured' as const });
      await this.options.store.save({ kind: 'sensitive_change', record: unconfigured });
      await this.options.recordAudit({ ...auditBase, action: 'security.old_contact_notification.unconfigured' });
      return unconfigured;
    }
    if (!result.notificationId.trim()) {
      const failed = Object.freeze({ ...change, notificationStatus: 'failed' as const });
      await this.options.store.save({ kind: 'sensitive_change', record: failed });
      return this.auditFailure(
        { ...auditBase, action: 'security.old_contact_notification.failed' },
        new TypeError('Old-contact notification adapter returned no notification id'),
      );
    }
    const queued = Object.freeze({
      ...change,
      notificationStatus: 'queued' as const,
      notificationId: result.notificationId,
    });
    await this.options.store.save({ kind: 'sensitive_change', record: queued });
    await this.options.recordAudit({ ...auditBase, action: 'security.old_contact_notification.queued' });
    return queued;
  }

  private async saveVerification(
    record: OrganizationVerification,
    auditBase: Omit<SecurityVaultAuditEvent, 'action'>,
    action: SecurityVaultAuditAction,
  ): Promise<OrganizationVerification> {
    await this.options.store.save({ kind: 'organization_verification', record });
    await this.options.recordAudit({ ...auditBase, action });
    return record;
  }

  private async auditFailure(event: SecurityVaultAuditEvent, error: unknown): Promise<never> {
    try {
      await this.options.recordAudit(event);
    } catch (auditError) {
      throw new AggregateError([error, auditError], 'Security operation and audit recording both failed');
    }
    throw error;
  }
}
