import test from 'node:test';
import assert from 'node:assert/strict';
import { ConsentStore } from '../src/consent/index.ts';

test('prompt 020 consent service supports grant check list revoke audit and expiry', () => {
  const consent = new ConsentStore();
  const scope = consent.grantConsent('person-020', {
    grantedTo: { type: 'facility', id: 'hospital-020' },
    facilityId: 'hospital-020',
    category: 'health',
    dataType: 'fee_history',
    purpose: 'treatment',
    channel: 'whatsapp',
    expiresAt: '2026-12-15T10:00:00.000Z',
  }, 'scope-020', '2026-12-14T10:00:00.000Z', new Date('2026-12-14T10:00:00.000Z'));

  assert.deepEqual(consent.checkConsent('person-020', {
    facilityId: 'hospital-020',
    category: 'health',
    dataType: 'fee_history',
    purpose: 'treatment',
    channel: 'whatsapp',
  }, new Date('2026-12-14T10:01:00.000Z')), { granted: true, reason: 'Consent active' });

  assert.equal(consent.listConsents('person-020', { category: 'health' }, new Date('2026-12-14T10:02:00.000Z')).length, 1);
  assert.equal(consent.getAuditLog('person-020').length >= 2, true);

  assert.throws(() => consent.revokeConsent(scope.consentId, 'other-person', 'unauthorized', '2026-12-14T10:03:00.000Z'), /Unauthorized consent revoke/);
  consent.revokeConsent(scope.consentId, 'person-020', 'patient revoked', '2026-12-14T10:04:00.000Z');
  assert.equal(consent.checkConsent('person-020', {
    facilityId: 'hospital-020',
    category: 'health',
    dataType: 'fee_history',
    purpose: 'treatment',
    channel: 'whatsapp',
  }, new Date('2026-12-14T10:05:00.000Z')).granted, false);

  const expiring = consent.grantConsent('person-020-expiring', {
    grantedTo: { type: 'facility', id: 'hospital-020' },
    category: 'health',
    dataType: 'payment_history',
    purpose: 'insurance_claim',
    channel: 'push',
    expiresAt: '2026-12-14T10:06:00.000Z',
  }, 'scope-expiring', '2026-12-14T10:00:00.000Z', new Date('2026-12-14T10:00:00.000Z'));
  assert.equal(consent.expireConsents(new Date('2026-12-14T10:07:00.000Z')).some((item) => item.consentId === expiring.consentId), true);
});

test('prompt 020 break-glass aliases create auditable review queue entries', () => {
  const consent = new ConsentStore();
  consent.grantConsent('person-020', {
    grantedTo: { type: 'facility', id: 'hospital-020' },
    category: 'health',
    dataType: 'personal_profile',
    purpose: 'treatment',
    channel: 'in_app',
  }, 'scope-020', '2026-12-14T10:00:00.000Z', new Date('2026-12-14T10:00:00.000Z'));

  const access = consent.breakGlass('provider-020', 'person-020', 'Life-threatening emergency', new Date('2026-12-14T10:01:00.000Z'));
  assert.equal(consent.listBreakGlassReviewQueue().length, 1);
  const reviewed = consent.reviewBreakGlassAccess(access.breakGlassId, 'reviewer-020', 'approved', 'Reviewed', '2026-12-14T10:02:00.000Z');
  assert.equal(reviewed.status, 'reviewed');
  assert.equal(consent.listBreakGlassReviewQueue().length, 0);
});
