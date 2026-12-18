import assert from 'node:assert/strict';
import test from 'node:test';

import {
  validateHealthOperatingModel,
  createHealthPublicBoundary,
  isSafeHealthHandoff,
} from '../src/public-information/index.ts';

test('Prompt 001 distinguishes large-hospital visibility from small-clinic operations', () => {
  assert.equal(validateHealthOperatingModel('large-hospital'), true);
  assert.equal(validateHealthOperatingModel('small-clinic'), true);
  assert.throws(() => validateHealthOperatingModel('hospital-management-system'), /operating model/i);

  assert.deepEqual(createHealthPublicBoundary('large-hospital'), {
    publicProfile: true,
    localPatientRecords: false,
    handoffRequired: true,
  });
  assert.deepEqual(createHealthPublicBoundary('small-clinic'), {
    publicProfile: true,
    localPatientRecords: true,
    handoffRequired: false,
  });
});

test('Prompt 001 requires an HTTPS institution-owned handoff', () => {
  assert.equal(isSafeHealthHandoff('https://hospital.example/patient-portal'), true);
  assert.equal(isSafeHealthHandoff('http://hospital.example/patient-portal'), false);
  assert.equal(isSafeHealthHandoff('//hospital.example/patient-portal'), false);
});
