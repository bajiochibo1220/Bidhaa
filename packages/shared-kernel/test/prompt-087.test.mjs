import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { SharedImmutableAuditLog } from '../src/audit/index.ts';
import { SecurityVaultService } from '../src/security-vault/index.ts';
import { createSecurityVaultAuditAdapter } from '../src/security-vault/index.ts';

const now = '2026-12-16T10:00:00.000Z';

function createMemoryRecordStore(records) {
  const stepUps = new Map();
  const verifications = new Map();
  return {
    save(record) {
      records.push(record);
      if (record.kind === 'step_up') stepUps.set(record.record.stepUpId, record.record);
      else verifications.set(record.record.verificationId, record.record);
    },
    getStepUp(stepUpId) {
      return stepUps.get(stepUpId);
    },
    getOrganizationVerification(verificationId) {
      return verifications.get(verificationId);
    },
    consumeStepUp(input) {
      const current = stepUps.get(input.stepUpId);
      if (!current || current.status !== 'verified' || current.actorId !== input.actorId ||
          current.subjectId !== input.subjectId || current.action !== input.action ||
          !current.expiresAt || Date.parse(current.expiresAt) <= Date.parse(input.now)) return undefined;
      const consumed = Object.freeze({ ...current, status: 'consumed', consumedAt: input.now });
      this.save({ kind: 'step_up', record: consumed });
      return consumed;
    },
  };
}

function createSecurityVault(options = {}) {
  const audits = [];
  const records = [];
  const store = createMemoryRecordStore(records);
  const service = new SecurityVaultService({
    authorize: options.authorize ?? (() => true),
    recordAudit: (event) => audits.push(event),
    store,
    allowDirectSensitiveChange: options.allowDirectSensitiveChange ?? (() => false),
    ...(options.stepUpProvider ? { stepUpProvider: options.stepUpProvider } : {}),
    ...(options.organizationVerifier ? { organizationVerifier: options.organizationVerifier } : {}),
  });
  return { service, audits, records, store };
}

test('Prompt 087 requires authorized short-lived step-up and consumes it once', async () => {
  const { service, audits, records } = createSecurityVault({
    allowDirectSensitiveChange: () => true,
    stepUpProvider: {
      verify: async () => ({ status: 'verified', provider: 'test-mfa', providerReference: 'sensitive-proof-ref' }),
    },
  });
  const challenge = await service.requestStepUp({
    actorId: 'owner-087',
    subjectId: 'owner-087',
    action: 'change-recovery-email',
  }, now);
  let changes = 0;
  const input = {
    actorId: 'owner-087',
    subjectId: 'owner-087',
    action: 'change-recovery-email',
    stepUpId: challenge.stepUpId,
  };

  await service.applySensitiveChange(input, () => { changes += 1; }, '2026-12-16T10:01:00.000Z');
  await assert.rejects(service.applySensitiveChange(input, () => { changes += 1; }, '2026-12-16T10:02:00.000Z'), /invalid, expired or already used/);

  assert.equal(challenge.status, 'verified');
  assert.equal(challenge.expiresAt, '2026-12-16T10:05:00.000Z');
  assert.equal('providerReference' in challenge, false);
  assert.equal(changes, 1);
  assert.deepEqual(records.map(({ record }) => record.status), ['verified', 'consumed']);
  assert.deepEqual(audits.map(({ action }) => action), [
    'security.step_up.verified',
    'security.step_up.consumed',
    'security.step_up.denied',
  ]);
});

test('Prompt 087 prevents concurrent replay of a step-up challenge', async () => {
  const { service } = createSecurityVault({
    allowDirectSensitiveChange: () => true,
    stepUpProvider: {
      verify: async () => ({ status: 'verified', provider: 'test-mfa', providerReference: 'proof' }),
    },
  });
  const challenge = await service.requestStepUp({
    actorId: 'owner-087',
    subjectId: 'owner-087',
    action: 'change-recovery-email',
  }, now);
  let changes = 0;
  const input = {
    actorId: 'owner-087',
    subjectId: 'owner-087',
    action: 'change-recovery-email',
    stepUpId: challenge.stepUpId,
  };
  const results = await Promise.allSettled([
    service.applySensitiveChange(input, () => { changes += 1; }, '2026-12-16T10:01:00.000Z'),
    service.applySensitiveChange(input, () => { changes += 1; }, '2026-12-16T10:01:00.000Z'),
  ]);

  assert.equal(results.filter((result) => result.status === 'fulfilled').length, 1);
  assert.equal(results.filter((result) => result.status === 'rejected').length, 1);
  assert.equal(changes, 1);
});

test('Prompt 087 rejects unauthorized and unconfigured step-up without allowing account changes', async () => {
  const blocked = createSecurityVault({
    authorize: () => false,
    stepUpProvider: { verify: async () => { throw new Error('Must not call provider'); } },
  });
  await assert.rejects(blocked.service.requestStepUp({
    actorId: 'attacker',
    subjectId: 'owner-087',
    action: 'change-email',
  }, now), /Unauthorized/);
  assert.deepEqual(blocked.audits.map(({ action }) => action), ['security.step_up.denied']);
  assert.equal(blocked.records.length, 0);

  const unconfigured = createSecurityVault({ allowDirectSensitiveChange: () => true });
  const challenge = await unconfigured.service.requestStepUp({
    actorId: 'owner-087',
    subjectId: 'owner-087',
    action: 'change-email',
  }, now);
  assert.equal(challenge.status, 'unconfigured');
  await assert.rejects(unconfigured.service.applySensitiveChange({
    actorId: 'owner-087',
    subjectId: 'owner-087',
    action: 'change-email',
    stepUpId: challenge.stepUpId,
  }, () => assert.fail('Change must remain blocked'), now), /invalid, expired or already used/);
});

test('Prompt 087 expires step-up challenges and rejects invalid timestamps', async () => {
  const { service, audits, records } = createSecurityVault({
    allowDirectSensitiveChange: () => true,
    stepUpProvider: {
      verify: async () => ({ status: 'verified', provider: 'test-mfa', providerReference: 'proof' }),
    },
  });
  const challenge = await service.requestStepUp({
    actorId: 'owner-087',
    subjectId: 'owner-087',
    action: 'change-email',
  }, now);
  await assert.rejects(service.applySensitiveChange({
    actorId: 'owner-087',
    subjectId: 'owner-087',
    action: 'change-email',
    stepUpId: challenge.stepUpId,
  }, () => assert.fail('Expired challenge must not apply'), '2026-12-16T10:05:00.000Z'), /invalid, expired or already used/);
  await assert.rejects(service.requestStepUp({
    actorId: 'owner-087',
    subjectId: 'owner-087',
    action: 'change-email',
  }, 'not-a-time'), /Step-up time is invalid/);

  assert.equal(records.at(-1).record.status, 'expired');
  assert.ok(audits.some(({ action }) => action === 'security.step_up.expired'));
});

test('Prompt 087 verifies organizations only through an authorized verifier and expires stale status', async () => {
  const { service, audits, records } = createSecurityVault({
    authorize: (request) => request.operation === 'verify_organization'
      ? request.actorId === 'reviewer-087' && request.actorId !== request.organizationId
      : request.actorId === request.subjectId,
    organizationVerifier: {
      verify: async () => ({
        status: 'verified',
        provider: 'test-kyb',
        evidenceReference: 'evidence-ref-087',
        expiresAt: '2026-12-16T11:00:00.000Z',
      }),
    },
  });
  await assert.rejects(service.verifyOrganization({
    organizationId: 'org-087',
    actorId: 'org-087',
    evidenceReference: 'submitted-reference',
  }, now), /Unauthorized/);
  const verified = await service.verifyOrganization({
    organizationId: 'org-087',
    actorId: 'reviewer-087',
    evidenceReference: 'submitted-reference',
  }, now);

  assert.equal(verified.status, 'verified');
  assert.equal(verified.evidenceReference, 'evidence-ref-087');
  assert.equal(await service.getOrganizationVerification(verified.verificationId, 'other-reviewer'), undefined);
  const expired = await service.getOrganizationVerification(verified.verificationId, 'reviewer-087', '2026-12-16T11:00:00.000Z');

  assert.equal(expired.status, 'expired');
  assert.deepEqual(records.filter(({ kind }) => kind === 'organization_verification').map(({ record }) => record.status), ['verified', 'expired']);
  assert.ok(audits.some(({ action }) => action === 'security.organization_verification.denied'));
  assert.ok(audits.some(({ action }) => action === 'security.organization_verification.verified'));
  assert.ok(audits.some(({ action }) => action === 'security.organization_verification.expired'));
});

test('Prompt 087 records provider failure and can recover on a later verification attempt', async () => {
  let failing = true;
  const { service, audits } = createSecurityVault({
    stepUpProvider: {
      verify: async () => {
        if (failing) {
          failing = false;
          throw new Error('MFA provider unavailable');
        }
        return { status: 'verified', provider: 'test-mfa', providerReference: 'recovered-proof' };
      },
    },
  });
  const request = { actorId: 'owner-087', subjectId: 'owner-087', action: 'change-email' };

  await assert.rejects(service.requestStepUp(request, now), /MFA provider unavailable/);
  const challenge = await service.requestStepUp(request, now);

  assert.equal(challenge.status, 'verified');
  assert.deepEqual(audits.map(({ action }) => action), ['security.step_up.failed', 'security.step_up.verified']);
});

test('Prompt 087 routes security events through the existing immutable Kernel audit log', async () => {
  const auditLog = new SharedImmutableAuditLog();
  const service = new SecurityVaultService({
    authorize: () => true,
    recordAudit: createSecurityVaultAuditAdapter(auditLog),
    store: createMemoryRecordStore([]),
  });

  await service.requestStepUp({ actorId: 'owner-087', subjectId: 'owner-087', action: 'change-email' }, now);

  const entries = auditLog.list('self', 'owner-087');
  assert.equal(entries.length, 1);
  assert.equal(entries[0].category, 'security-vault');
  assert.equal(entries[0].action, 'security.step_up.unconfigured');
  assert.throws(() => auditLog.update(entries[0].logId, { action: 'rewritten' }), /immutable/);
});

test('Prompt 087 provides schema records and a safe unavailable-state vault page', () => {
  const schema = readFileSync(new URL('../../../packages/database/prisma/schema.prisma', import.meta.url), 'utf8');
  const migration = readFileSync(new URL('../../../packages/database/prisma/migrations/20261216000600_prompt087_security_vault/migration.sql', import.meta.url), 'utf8');
  const repository = readFileSync(new URL('../../../apps/web/app/api/security-vault/_repository.ts', import.meta.url), 'utf8');
  const page = readFileSync(new URL('../../../apps/web/app/security-vault/page.tsx', import.meta.url), 'utf8');
  const shell = readFileSync(new URL('../../../apps/web/app/AppShell.tsx', import.meta.url), 'utf8');

  assert.match(schema, /model OrganizationVerificationRecord/);
  assert.match(schema, /model VaultStepUpChallenge/);
  assert.doesNotMatch(migration, /"password"|"otpCode"|"documentContent"/);
  assert.match(migration, /CREATE TABLE "OrganizationVerificationRecord"/);
  assert.match(migration, /CREATE TABLE "VaultStepUpChallenge"/);
  assert.match(repository, /vaultStepUpChallenge\.upsert/);
  assert.match(repository, /organizationVerificationRecord\.upsert/);
  assert.match(repository, /auditLog\.create/);
  assert.match(repository, /vaultStepUpChallenge\.updateMany/);
  assert.match(repository, /createPersistentSecurityVaultService/);
  assert.match(page, /no approved organization-verification provider is configured/);
  assert.match(page, /step-up verification are not configured/);
  assert.match(shell, /href: '\/security-vault'/);
});
