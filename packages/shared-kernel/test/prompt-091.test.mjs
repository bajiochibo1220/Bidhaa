import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { NotificationStore } from '../src/notifications/index.ts';
import {
  SecurityVaultService,
  createSecurityVaultOldContactNotificationAdapter,
} from '../src/security-vault/index.ts';

const now = '2026-12-16T10:00:00.000Z';

function createMemoryStore() {
  const stepUps = new Map();
  const changes = new Map();
  return {
    save(record) {
      if (record.kind === 'step_up') stepUps.set(record.record.stepUpId, record.record);
      else if (record.kind === 'sensitive_change') changes.set(record.record.changeId, record.record);
    },
    getStepUp(id) {
      return stepUps.get(id);
    },
    getOrganizationVerification() {
      return undefined;
    },
    getSensitiveChange(id) {
      return changes.get(id);
    },
    transitionSensitiveChange(input) {
      const current = changes.get(input.changeId);
      if (!current || current.status !== input.expectedStatus) return undefined;
      const updated = Object.freeze({
        ...current,
        status: input.status,
        ...(input.approverId ? { approverId: input.approverId } : {}),
        ...(input.approvedAt ? { approvedAt: input.approvedAt } : {}),
        ...(input.appliedAt ? { appliedAt: input.appliedAt } : {}),
      });
      changes.set(input.changeId, updated);
      return updated;
    },
    consumeStepUp(input) {
      const current = stepUps.get(input.stepUpId);
      if (!current || current.status !== 'verified' || current.actorId !== input.actorId ||
        current.subjectId !== input.subjectId || current.action !== input.action ||
        !current.expiresAt || Date.parse(current.expiresAt) <= Date.parse(input.now)) return undefined;
      const consumed = Object.freeze({ ...current, status: 'consumed', consumedAt: input.now });
      stepUps.set(input.stepUpId, consumed);
      return consumed;
    },
  };
}

function createVault(options = {}) {
  const audits = [];
  const store = createMemoryStore();
  const service = new SecurityVaultService({
    authorize: options.authorize ?? (() => true),
    recordAudit: (event) => audits.push(event),
    store,
    ...(options.stepUpProvider ? { stepUpProvider: options.stepUpProvider } : {}),
    ...(options.oldContactNotifications ? { oldContactNotifications: options.oldContactNotifications } : {}),
  });
  return { service, store, audits };
}

const verifiedFactor = {
  verify: async () => ({ status: 'verified', provider: 'test-factor', providerReference: 'factor-proof-091' }),
};

test('Prompt 091 requires independent restricted approval and queues old-contact notice via shared notifications', async () => {
  const notifications = new NotificationStore();
  const oldContactNotifications = createSecurityVaultOldContactNotificationAdapter(
    notifications,
    (subjectId) => subjectId === 'owner-091' ? 'old-contact-091' : undefined,
  );
  const authorize = (request) => {
    if (request.operation === 'sensitive_change') {
      return (request.actorId === 'owner-091' && request.action === 'change-recovery-email') ||
        (request.actorId === 'reviewer-091' && request.action === 'approve-sensitive-change:change-recovery-email');
    }
    if (request.operation === 'approve_sensitive_change' || request.operation === 'apply_sensitive_change') {
      return request.actorId === 'reviewer-091' && request.action === 'change-recovery-email';
    }
    return false;
  };
  const { service, audits, store } = createVault({ authorize, stepUpProvider: verifiedFactor, oldContactNotifications });
  const requesterFactor = await service.requestStepUp({
    actorId: 'owner-091',
    subjectId: 'owner-091',
    action: 'change-recovery-email',
  }, now);
  const pending = await service.requestSensitiveChange({
    actorId: 'owner-091',
    subjectId: 'owner-091',
    action: 'change-recovery-email',
    changeReference: 'opaque-change-ref-091',
    stepUpId: requesterFactor.stepUpId,
  }, '2026-12-16T10:01:00.000Z');

  assert.equal(pending.status, 'pending_approval');
  assert.equal(pending.notificationStatus, 'queued');
  assert.equal(notifications.list('old-contact-091')[0]?.type, 'security_alert');
  assert.doesNotMatch(notifications.list('old-contact-091')[0]?.body ?? '', /opaque-change-ref-091/);
  assert.equal(store.getSensitiveChange(pending.changeId)?.changeReference, 'opaque-change-ref-091');
  await assert.rejects(() => service.approveSensitiveChange({
    actorId: 'owner-091',
    changeId: pending.changeId,
    stepUpId: requesterFactor.stepUpId,
  }, '2026-12-16T10:02:00.000Z'), /unavailable for restricted approval/);

  const approverFactor = await service.requestStepUp({
    actorId: 'reviewer-091',
    subjectId: 'owner-091',
    action: 'approve-sensitive-change:change-recovery-email',
  }, '2026-12-16T10:02:00.000Z');
  const approved = await service.approveSensitiveChange({
    actorId: 'reviewer-091',
    changeId: pending.changeId,
    stepUpId: approverFactor.stepUpId,
  }, '2026-12-16T10:03:00.000Z');
  assert.equal(approved.status, 'approved');
  assert.equal(approved.approverId, 'reviewer-091');
  await assert.rejects(() => service.applyApprovedSensitiveChange({
    actorId: 'owner-091',
    changeId: pending.changeId,
  }, () => assert.fail('Requester cannot apply an approved change'), '2026-12-16T10:04:00.000Z'), /Only the restricted approver/);

  let shouldFail = true;
  await assert.rejects(() => service.applyApprovedSensitiveChange({
    actorId: 'reviewer-091',
    changeId: pending.changeId,
  }, () => {
    if (shouldFail) throw new Error('Domain update unavailable');
  }, '2026-12-16T10:04:00.000Z'), /Domain update unavailable/);
  assert.equal(store.getSensitiveChange(pending.changeId)?.status, 'approved');
  shouldFail = false;
  const applied = await service.applyApprovedSensitiveChange({
    actorId: 'reviewer-091',
    changeId: pending.changeId,
  }, () => {}, '2026-12-16T10:05:00.000Z');

  assert.equal(applied.status, 'applied');
  assert.deepEqual(audits.map(({ action }) => action).filter((action) => action.startsWith('security.sensitive_change.')), [
    'security.sensitive_change.requested',
    'security.sensitive_change.denied',
    'security.sensitive_change.approved',
    'security.sensitive_change.failed',
    'security.sensitive_change.applied',
  ]);
});

test('Prompt 091 blocks approval without old-contact notice and retries notification failures', async () => {
  let failNotification = true;
  let failedChangeId;
  const notify = {
    queue: async ({ changeId }) => {
      failedChangeId = changeId;
      if (failNotification) throw new Error('notification queue unavailable');
      return { status: 'queued', notificationId: 'old-contact-notice-091' };
    },
  };
  const { service, store } = createVault({
    stepUpProvider: verifiedFactor,
    oldContactNotifications: notify,
  });
  const factor = await service.requestStepUp({
    actorId: 'owner-091',
    subjectId: 'owner-091',
    action: 'change-email',
  }, now);
  await assert.rejects(() => service.requestSensitiveChange({
    actorId: 'owner-091',
    subjectId: 'owner-091',
    action: 'change-email',
    changeReference: 'opaque-ref-091',
    stepUpId: factor.stepUpId,
  }, '2026-12-16T10:01:00.000Z'), /notification queue unavailable/);
  const failed = store.getSensitiveChange(failedChangeId);
  assert.equal(failed?.notificationStatus, 'failed');

  failNotification = false;
  const queued = await service.retryOldContactNotification({
    actorId: 'owner-091',
    changeId: failedChangeId,
  }, '2026-12-16T10:02:00.000Z');
  assert.equal(queued.notificationStatus, 'queued');
  assert.equal(queued.notificationId, 'old-contact-notice-091');
});

test('Prompt 091 fails closed on legacy one-person sensitive-change application', async () => {
  const { service } = createVault({ stepUpProvider: verifiedFactor });
  const factor = await service.requestStepUp({
    actorId: 'owner-091',
    subjectId: 'owner-091',
    action: 'change-recovery-email',
  }, now);
  const directInput = {
    actorId: 'owner-091',
    subjectId: 'owner-091',
    action: 'change-recovery-email',
    stepUpId: factor.stepUpId,
  };
  await assert.rejects(() => service.applySensitiveChange(
    directInput,
    () => assert.fail('Direct one-person changes are disabled'),
    '2026-12-16T10:01:00.000Z',
  ), /requires the pending restricted-approval workflow/);

  const pending = await service.requestSensitiveChange({
    ...directInput,
    changeReference: 'opaque-ref-091',
  }, '2026-12-16T10:02:00.000Z');
  assert.equal(pending.status, 'pending_approval');
  assert.equal(pending.notificationStatus, 'unconfigured');
  const reviewerFactor = await service.requestStepUp({
    actorId: 'reviewer-091',
    subjectId: 'owner-091',
    action: 'approve-sensitive-change:change-recovery-email',
  }, '2026-12-16T10:03:00.000Z');
  await assert.rejects(() => service.approveSensitiveChange({
    actorId: 'reviewer-091',
    changeId: pending.changeId,
    stepUpId: reviewerFactor.stepUpId,
  }, '2026-12-16T10:04:00.000Z'), /unavailable for restricted approval/);
});

test('Prompt 091 rejects an expired factor and persists only opaque change references', async () => {
  const { service } = createVault({ stepUpProvider: verifiedFactor });
  const factor = await service.requestStepUp({
    actorId: 'owner-091',
    subjectId: 'owner-091',
    action: 'change-email',
  }, now);
  await assert.rejects(() => service.requestSensitiveChange({
    actorId: 'owner-091',
    subjectId: 'owner-091',
    action: 'change-email',
    changeReference: 'opaque-ref-091',
    stepUpId: factor.stepUpId,
  }, '2026-12-16T10:05:00.000Z'), /invalid, expired or already used/);

  const schema = readFileSync(new URL('../../../packages/database/prisma/schema.prisma', import.meta.url), 'utf8');
  const migration = readFileSync(new URL('../../../packages/database/prisma/migrations/20261216000900_prompt091_vault_core/migration.sql', import.meta.url), 'utf8');
  const repository = readFileSync(new URL('../../../apps/web/app/api/security-vault/_repository.ts', import.meta.url), 'utf8');
  const page = readFileSync(new URL('../../../apps/web/app/security-vault/page.tsx', import.meta.url), 'utf8');
  assert.match(schema, /model PendingSensitiveChange \{/);
  assert.match(migration, /"requesterId" TEXT NOT NULL/);
  assert.match(migration, /"approverId" <> "requesterId"/);
  assert.doesNotMatch(migration, /"email"|"phone"|"contactAddress"|"newValue"/);
  assert.match(repository, /pendingSensitiveChange\.updateMany/);
  assert.match(page, /independent authorized reviewer/);
  assert.match(page, /no delivery provider is connected/);
});
