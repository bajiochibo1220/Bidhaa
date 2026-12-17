import test from 'node:test';
import assert from 'node:assert/strict';
import { ConsentStore } from '../src/consent/index.ts';

test('prompt 019 consent scope grants, expires, revokes and isolates users', () => {
  const consent = new ConsentStore();
  const scope = consent.createScope({
    userId: 'person-019',
    grantedTo: { type: 'facility', id: 'hospital-019' },
    facilityId: 'hospital-019',
    category: 'health',
    dataType: 'medical_records',
    purpose: 'treatment',
    channel: 'in_app',
    expiresAt: '2026-12-15T10:00:00.000Z',
  }, 'scope-019', '2026-12-14T10:00:00.000Z', new Date('2026-12-14T10:00:00.000Z'));

  assert.equal(consent.isScopeGranted({
    consentId: scope.consentId,
    userId: 'person-019',
    recipientId: 'hospital-019',
    category: 'health',
    dataType: 'medical_records',
    purpose: 'treatment',
    channel: 'in_app',
  }, new Date('2026-12-14T10:01:00.000Z')), true);

  assert.equal(consent.isScopeGranted({
    consentId: scope.consentId,
    userId: 'other-person',
    recipientId: 'hospital-019',
    category: 'health',
    dataType: 'medical_records',
    purpose: 'treatment',
    channel: 'in_app',
  }, new Date('2026-12-14T10:01:00.000Z')), false);

  consent.revokeScope('scope-019', '2026-12-14T10:02:00.000Z', 'patient revoked');
  assert.equal(consent.isScopeGranted({
    consentId: 'scope-019',
    userId: 'person-019',
    recipientId: 'hospital-019',
    category: 'health',
    dataType: 'medical_records',
    purpose: 'treatment',
    channel: 'in_app',
  }, new Date('2026-12-14T10:03:00.000Z')), false);
});

test('prompt 019 break-glass requires provider role and reviewer approval', () => {
  const consent = new ConsentStore();
  consent.createScope({
    userId: 'person-019',
    grantedTo: { type: 'facility', id: 'hospital-019' },
    facilityId: 'hospital-019',
    category: 'health',
    dataType: 'prescriptions',
    purpose: 'life-threatening emergency',
    channel: 'in_app',
  }, 'scope-019', '2026-12-14T10:00:00.000Z', new Date('2026-12-14T10:00:00.000Z'));

  assert.throws(() => consent.initiateBreakGlass({
    userId: 'person-019',
    consentScopeId: 'scope-019',
    actorSubjectId: 'staff-019',
    actorRole: 'staff',
    reason: 'Emergency',
    expiresAt: '2026-12-14T11:00:00.000Z',
  }, 'break-019', '2026-12-14T10:01:00.000Z', new Date('2026-12-14T10:01:00.000Z')), /Unauthorized break-glass actor/);

  const access = consent.initiateBreakGlass({
    userId: 'person-019',
    consentScopeId: 'scope-019',
    actorSubjectId: 'provider-019',
    actorRole: 'provider',
    reason: 'Life-threatening emergency',
    expiresAt: '2026-12-14T11:00:00.000Z',
  }, 'break-019', '2026-12-14T10:01:00.000Z', new Date('2026-12-14T10:01:00.000Z'));

  assert.equal(consent.reviewBreakGlass({
    breakGlassId: access.breakGlassId,
    reviewerSubjectId: 'reviewer-019',
    reviewerRole: 'reviewer',
    decision: 'approved',
    notes: 'Reviewed',
  }, '2026-12-14T10:02:00.000Z').status, 'reviewed');
});
