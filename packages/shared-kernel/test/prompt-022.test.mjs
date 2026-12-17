import test from 'node:test';
import assert from 'node:assert/strict';
import { ConsentStore } from '../src/consent/index.ts';

test('prompt 022 desktop consent center filters rows and exposes revoke actions', () => {
  const consent = new ConsentStore();
  consent.grantConsent('patient-022', {
    grantedTo: { type: 'facility', id: 'aga-khan' },
    facilityId: 'aga-khan',
    category: 'health',
    dataType: 'medical_records',
    purpose: 'treatment',
    channel: 'in_app',
  }, 'health-022', '2026-12-14T10:00:00.000Z', new Date('2026-12-14T10:00:00.000Z'));
  consent.grantConsent('patient-022', {
    grantedTo: { type: 'facility', id: 'uon' },
    facilityId: 'uon',
    category: 'education',
    dataType: 'academic_records',
    purpose: 'employer_sharing',
    channel: 'in_app',
  }, 'education-022', '2026-12-14T10:01:00.000Z', new Date('2026-12-14T10:01:00.000Z'));

  const rows = consent.getConsentCenterRows('patient-022', 'patient-022', { category: 'health', dataType: 'medical_records' }, new Date('2026-12-14T10:02:00.000Z'));
  assert.equal(rows.length, 1);
  assert.equal(rows[0].category, 'health');
  assert.equal(rows[0].action, 'Revoke');
  assert.throws(() => consent.getConsentCenterRows('patient-022', 'other-patient', {}, new Date('2026-12-14T10:02:00.000Z')), /Unauthorized consent view/);
});
