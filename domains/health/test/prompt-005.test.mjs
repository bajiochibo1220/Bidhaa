import assert from 'node:assert/strict';
import test from 'node:test';

import {
  getHealthVision,
  getHealthCategoryRegistration,
} from '../src/public-information/index.ts';

test('Prompt 005 exposes the Health vision and mission', () => {
  assert.equal(getHealthVision().category, 'Health');
  assert.equal(getHealthVision().mission.includes('Patients find care instantly'), true);
  assert.equal(getHealthVision().hmsBoundary, 'Platform visibility and handoff; providers retain HMS');
});

test('Prompt 005 registers Health as an adaptive category without sub-types', () => {
  const registration = getHealthCategoryRegistration();
  assert.equal(registration.slug, 'health');
  assert.equal(registration.hasSubTypes, false);
  assert.equal(registration.cascadeEnabled, true);
  assert.equal(registration.financeAdminAllowed, false);
});
