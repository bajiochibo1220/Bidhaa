import test from 'node:test';
import assert from 'node:assert/strict';
import { ConsentStore } from '../src/consent/index.ts';

test('prompt 021 consent center exposes audit, revoke impact and owner-only bulk revoke', () => {
  const consent = new ConsentStore();
  consent.grantConsent('patient-021', {
    grantedTo: { type: 'facility', id: 'aga-khan' },
    facilityId: 'aga-khan',
    category: 'health',
    dataType: 'medical_records',
    purpose: 'treatment',
    channel: 'in_app',
    expiresAt: '2027-01-15T00:00:00.000Z',
  }, 'aga-khan-consent', '2026-12-14T10:00:00.000Z', new Date('2026-12-14T10:00:00.000Z'));

  const view = consent.getConsentCenterView('patient-021', new Date('2026-12-14T10:01:00.000Z'));
  assert.equal(view.active.length, 1);
  assert.equal(view.audit.length >= 1, true);
  assert.equal(view.breakGlass.length, 0);
  assert.match(consent.explainRevokeImpact('aga-khan-consent', 'patient-021').plainLanguage, /will not access/i);
  assert.throws(() => consent.revokeAllConsents('patient-021', 'other-patient', { category: 'health' }, 'unauthorized', '2026-12-14T10:02:00.000Z'), /Unauthorized consent revoke/);

  const revoked = consent.revokeAllConsents('patient-021', 'patient-021', { category: 'health' }, 'patient revoked Health consents', '2026-12-14T10:03:00.000Z');
  assert.equal(revoked.length, 1);
  assert.equal(consent.checkConsent('patient-021', {
    facilityId: 'aga-khan',
    category: 'health',
    dataType: 'medical_records',
    purpose: 'treatment',
    channel: 'in_app',
  }, new Date('2026-12-14T10:04:00.000Z')).granted, false);
});

test('prompt 021 break-glass audit log is patient-visible and reviewer-gated', () => {
  const consent = new ConsentStore();
  consent.grantConsent('patient-021', {
    grantedTo: { type: 'facility', id: 'aga-khan' },
    facilityId: 'aga-khan',
    category: 'health',
    dataType: 'medical_records',
    purpose: 'treatment',
    channel: 'in_app',
  }, 'scope-021', '2026-12-14T10:00:00.000Z', new Date('2026-12-14T10:00:00.000Z'));

  const access = consent.breakGlass('provider-021', 'patient-021', 'Patient is unconscious', new Date('2026-12-14T10:01:00.000Z'));
  assert.equal(consent.getBreakGlassLog('patient-021').length, 1);
  assert.throws(() => consent.reviewBreakGlass({ breakGlassId: access.breakGlassId, reviewerSubjectId: 'provider-021', reviewerRole: 'provider', decision: 'approved' }), /Unauthorized break-glass reviewer/);
  consent.reviewBreakGlassAccess(access.breakGlassId, 'reviewer-021', 'approved', 'Emergency access reviewed');
  assert.equal(consent.getAuditLog('patient-021').some((event) => event.action === 'break_glass_reviewed'), true);
});
