import assert from 'node:assert/strict';
import test from 'node:test';

import { SharedHandoffStore, getHandoffInstitutionTypes, getHandoffDisclaimerText } from '../src/handoffs/index.ts';

test('Prompt 074 institution handoff types and disclaimer are explicit', () => {
  const types = getHandoffInstitutionTypes();
  assert.ok(types.university.includes('Student Portal'));
  assert.ok(types.hospital.includes('Patient Portal'));
  assert.ok(types.bank.includes('Online Banking'));
  assert.match(getHandoffDisclaimerText('Aga Khan Hospital', 'BidhaaLink'), /Aga Khan Hospital/);
  assert.match(getHandoffDisclaimerText('Aga Khan Hospital', 'BidhaaLink'), /BidhaaLink/);
});

test('Prompt 074 configured handoff requires HTTPS and can be prepared for consent', () => {
  const store = new SharedHandoffStore();
  store.registerLink({
    institutionId: 'hospital-074',
    businessId: 'aga-khan',
    title: 'Patient Portal',
    description: 'Access your patient records',
    icon: 'portal',
    url: 'https://hospital.example/patient',
    category: 'hospital',
    disclaimerRequired: true,
    openedInNewTab: true,
    active: true,
    order: 0,
  });
  const prepared = store.prepareHandoff({
    institutionId: 'hospital-074',
    title: 'Patient Portal',
    userId: 'person-074',
    returnContext: '/health/hospital-074',
  });
  assert.equal(prepared.status, 'consent-required');
});
