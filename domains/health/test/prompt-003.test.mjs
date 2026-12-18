import assert from 'node:assert/strict';
import test from 'node:test';

import {
  getHealthHandoffTypes,
  matchHealthNeed,
  getHealthAnchorRequirements,
} from '../src/public-information/index.ts';

test('Prompt 003 lists the large-hospital HMS handoff types', () => {
  assert.deepEqual(getHealthHandoffTypes(), [
    'Patient Portal',
    'Book Appointment',
    'Lab Results',
    'Telehealth',
    'Health Records',
    'Insurance Claims',
    'Prescription Refill',
  ]);
});

test('Prompt 003 maps common symptom and condition needs to care boundaries', () => {
  assert.ok(matchHealthNeed('chest pain').includes('Cardiologists'));
  assert.ok(matchHealthNeed('diabetes').includes('Nutritionists'));
  assert.ok(matchHealthNeed('cancer').includes('Oncologists'));
  assert.deepEqual(matchHealthNeed('unknown condition'), []);
});

test('Prompt 003 provides the Coronary Angiography Anchor requirements', () => {
  const requirements = getHealthAnchorRequirements('Coronary Angiography');
  assert.ok(requirements.includes('Fasting'));
  assert.ok(requirements.includes('Insurance pre-authorization'));
  assert.ok(requirements.includes('Transport home'));
});
