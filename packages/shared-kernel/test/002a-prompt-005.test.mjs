import assert from 'node:assert/strict';
import test from 'node:test';

import {
  canSendUnsolicitedAdultContact,
  evaluateAgeRestrictedFeature,
} from '../src/trust-safety/age-safety.ts';

const unknownAge = { status: 'unavailable', source: 'unavailable' };
const approvedAdult = { status: 'verified_adult', source: 'approved_service' };
const approvedMinor = { status: 'verified_minor', source: 'approved_service' };

test('Prompt 5 denies restricted features without approved age assurance and eligibility', () => {
  assert.deepEqual(evaluateAgeRestrictedFeature(unknownAge, 'gambling', {
    jurisdictionEligible: true,
    purposeConsent: true,
  }), { allowed: false, reason: 'age_assurance_unavailable' });
  assert.deepEqual(evaluateAgeRestrictedFeature(
    { status: 'verified_adult', source: 'self_reported' },
    'gambling',
    { jurisdictionEligible: true, purposeConsent: true },
  ), { allowed: false, reason: 'age_assurance_unavailable' });
  assert.deepEqual(evaluateAgeRestrictedFeature(approvedMinor, 'targeted_advertising', {
    jurisdictionEligible: true,
    purposeConsent: true,
  }), { allowed: false, reason: 'minor' });
  assert.deepEqual(evaluateAgeRestrictedFeature(approvedAdult, 'gambling', {
    jurisdictionEligible: false,
    purposeConsent: true,
  }), { allowed: false, reason: 'eligibility_required' });
});

test('Prompt 5 targeted ads require approved adult assurance and purpose consent', () => {
  assert.deepEqual(evaluateAgeRestrictedFeature(approvedAdult, 'targeted_advertising', {
    jurisdictionEligible: true,
    purposeConsent: false,
  }), { allowed: false, reason: 'consent_required' });
  assert.deepEqual(evaluateAgeRestrictedFeature(approvedAdult, 'targeted_advertising', {
    jurisdictionEligible: true,
    purposeConsent: true,
  }), { allowed: true });
});

test('Prompt 5 unsolicited adult contact requires approved adult assurance and recipient opt-in', () => {
  assert.equal(canSendUnsolicitedAdultContact({
    sender: approvedAdult,
    recipient: approvedMinor,
    recipientOptedIn: true,
  }), false);
  assert.equal(canSendUnsolicitedAdultContact({
    sender: approvedAdult,
    recipient: approvedAdult,
    recipientOptedIn: false,
  }), false);
  assert.equal(canSendUnsolicitedAdultContact({
    sender: approvedAdult,
    recipient: approvedAdult,
    recipientOptedIn: true,
  }), true);
});
