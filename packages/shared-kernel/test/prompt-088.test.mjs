import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { SharedImmutableAuditLog } from '../src/audit/index.ts';
import { ConsentStore } from '../src/consent/index.ts';
import { DataGovernanceService, isConsentRequired } from '../src/data-governance/index.ts';

const now = '2026-12-16T10:00:00.000Z';

function createGovernance(options = {}) {
  const consentStore = options.consentStore ?? new ConsentStore();
  const auditLog = new SharedImmutableAuditLog();
  const policies = [];
  const requests = [];
  const service = new DataGovernanceService({
    authorize: options.authorize ?? (() => true),
    consentStore,
    auditLog,
    saveRetentionPolicy: (policy) => {
      if (options.saveRetentionPolicy) return options.saveRetentionPolicy(policy);
      policies.push(policy);
    },
    saveDataRightsRequest: (request) => {
      if (options.saveDataRightsRequest) return options.saveDataRightsRequest(request);
      requests.push(request);
    },
  });
  return { service, consentStore, auditLog, policies, requests };
}

const personalRequest = {
  actorId: 'reader-088',
  subjectId: 'owner-088',
  dataType: 'profile',
  category: 'health',
  recipient: 'health-provider-088',
  purpose: 'care coordination',
  channel: 'in_app',
  classification: 'personal',
};

test('Prompt 088 classifies data and requires authorization before every access', async () => {
  assert.equal(isConsentRequired('personal'), true);
  assert.equal(isConsentRequired('sensitive'), true);
  assert.equal(isConsentRequired('restricted'), true);
  assert.equal(isConsentRequired('public'), false);
  const { service, auditLog } = createGovernance({
    authorize: (request) => request.actorId === 'reader-088',
  });

  const denied = await service.authorizeDataAccess(personalRequest, now);
  const publicAccess = await service.authorizeDataAccess({
    ...personalRequest,
    classification: 'public',
  }, now);

  assert.equal(denied.status, 'denied');
  assert.equal(denied.reason, 'No matching consent scope');
  assert.equal(publicAccess.status, 'allowed');
  assert.deepEqual(auditLog.list('self', 'reader-088').map(({ action }) => action), [
    'data.access.denied',
    'data.access.allowed',
  ]);
});

test('Prompt 088 matches consent to recipient, purpose, category, data and channel', async () => {
  const { service, consentStore } = createGovernance({
    authorize: (request) => request.actorId === 'reader-088',
  });
  consentStore.grantConsent('owner-088', {
    grantedTo: { type: 'organization', id: 'health-provider-088' },
    category: 'health',
    dataType: 'profile',
    purpose: 'care coordination',
    channel: 'in_app',
  }, 'consent-088', now);

  const allowed = await service.authorizeDataAccess(personalRequest, now);
  const wrongRecipient = await service.authorizeDataAccess({
    ...personalRequest,
    recipient: 'different-provider',
  }, now);
  const wrongPurpose = await service.authorizeDataAccess({
    ...personalRequest,
    purpose: 'marketing',
  }, now);

  assert.equal(allowed.status, 'allowed');
  assert.equal(wrongRecipient.status, 'denied');
  assert.equal(wrongPurpose.status, 'denied');
});

test('Prompt 088 rejects expired consent and untrusted access requests', async () => {
  const { service, consentStore, auditLog } = createGovernance({
    authorize: (request) => request.actorId === 'reader-088',
  });
  consentStore.grantConsent('owner-088', {
    grantedTo: { type: 'organization', id: 'health-provider-088' },
    category: 'health',
    dataType: 'profile',
    purpose: 'care coordination',
    channel: 'in_app',
    expiresAt: '2026-12-16T10:01:00.000Z',
  }, 'expiring-consent-088', now);
  const expired = await service.authorizeDataAccess(personalRequest, '2026-12-16T10:02:00.000Z');
  consentStore.grantConsent('owner-088', {
    grantedTo: { type: 'organization', id: 'health-provider-088' },
    category: 'health',
    dataType: 'profile',
    purpose: 'care coordination',
    channel: 'in_app',
  }, 'renewed-consent-088', '2026-12-16T10:03:00.000Z');
  const renewed = await service.authorizeDataAccess(personalRequest, '2026-12-16T10:04:00.000Z');
  const unauthorized = await service.authorizeDataAccess({
    ...personalRequest,
    actorId: 'attacker',
  }, now);

  assert.equal(expired.status, 'denied');
  assert.match(expired.reason, /expired/i);
  assert.equal(renewed.status, 'allowed');
  assert.equal(unauthorized.status, 'denied');
  assert.deepEqual(auditLog.list('self', 'attacker').map(({ action }) => action), ['data.access.denied']);
  assert.throws(() => consentStore.grantConsent('owner-088', {
    grantedTo: { type: 'organization', id: 'health-provider-088' },
    category: 'health',
    dataType: 'profile',
    purpose: 'care coordination',
    channel: 'in_app',
    expiresAt: 'not-a-timestamp',
  }, 'invalid-consent', now), /valid future timestamp/);
});

test('Prompt 088 configures only authorized, evidence-backed archive retention', async () => {
  const { service, policies, auditLog } = createGovernance({
    authorize: (request) => request.operation === 'configure_retention' && request.actorId === 'privacy-admin',
  });
  const policy = await service.configureRetentionPolicy({
    actorId: 'privacy-admin',
    category: 'health-records',
    classification: 'sensitive',
    retentionDays: 365,
    policyVersion: 'health-retention-v1',
    retentionBasis: 'Approved health records schedule HRS-1',
    approvalReference: 'approval-hrs-1',
  }, now);

  assert.equal(policy.action, 'archive');
  assert.equal(policies.length, 1);
  assert.equal(auditLog.configureRetention('health-records', 365, 'archive'), true);
  await assert.rejects(service.configureRetentionPolicy({
    actorId: 'unauthorized',
    category: 'health-records',
    classification: 'sensitive',
    retentionDays: 365,
    policyVersion: 'health-retention-v2',
    retentionBasis: 'unapproved',
    approvalReference: 'unapproved-reference',
  }, now), /Unauthorized/);
  assert.throws(() => auditLog.configureRetention('health-records', 365, 'delete'), /archiv/);
});

test('Prompt 088 records owner-bound export and deletion requests without claiming completion', async () => {
  const { service, requests } = createGovernance({ authorize: () => false });
  const exportRequest = await service.requestDataRights({
    requesterId: 'owner-088',
    subjectId: 'owner-088',
    requestType: 'export',
  }, now);
  const deletionRequest = await service.requestDataRights({
    requesterId: 'owner-088',
    subjectId: 'owner-088',
    requestType: 'deletion',
  }, now);

  assert.equal(exportRequest.status, 'unconfigured');
  assert.equal(deletionRequest.status, 'unconfigured');
  assert.equal(requests.length, 2);
  await assert.rejects(service.requestDataRights({
    requesterId: 'attacker',
    subjectId: 'owner-088',
    requestType: 'deletion',
  }, now), /Unauthorized/);
});

test('Prompt 088 surfaces persistence errors and allows a safe retry', async () => {
  let shouldFail = true;
  const { service, policies } = createGovernance({
    saveRetentionPolicy: (policy) => {
      if (shouldFail) {
        shouldFail = false;
        throw new Error('Retention store unavailable');
      }
      policies.push(policy);
    },
  });
  const input = {
    actorId: 'privacy-admin',
    category: 'profile',
    classification: 'personal',
    retentionDays: 90,
    policyVersion: 'profile-v1',
    retentionBasis: 'Approved profile retention policy',
    approvalReference: 'approval-profile-v1',
  };

  await assert.rejects(service.configureRetentionPolicy(input, now), /Retention store unavailable/);
  const result = await service.configureRetentionPolicy(input, now);

  assert.equal(result.action, 'archive');
  assert.equal(policies.length, 1);
});

test('Prompt 088 defines persistent governance records and an honest responsive UI', () => {
  const schema = readFileSync(new URL('../../../packages/database/prisma/schema.prisma', import.meta.url), 'utf8');
  const migration = readFileSync(new URL('../../../packages/database/prisma/migrations/20261216000700_prompt088_data_governance/migration.sql', import.meta.url), 'utf8');
  const repository = readFileSync(new URL('../../../apps/web/app/api/data-governance/_repository.ts', import.meta.url), 'utf8');
  const page = readFileSync(new URL('../../../apps/web/app/data-governance/page.tsx', import.meta.url), 'utf8');
  const shell = readFileSync(new URL('../../../apps/web/app/AppShell.tsx', import.meta.url), 'utf8');

  assert.match(schema, /model DataRetentionPolicyRecord/);
  assert.match(schema, /model DataRightsRequestRecord/);
  assert.match(migration, /CREATE TYPE "RetentionPolicyAction" AS ENUM \('archive'\)/);
  assert.match(repository, /dataRetentionPolicyRecord\.create/);
  assert.match(repository, /dataRightsRequestRecord\.create/);
  assert.match(page, /No jurisdiction-approved retention schedule is configured/);
  assert.match(page, /never deletes audit records/);
  assert.match(page, /Request a data export/);
  assert.match(shell, /href: '\/data-governance'/);
});
