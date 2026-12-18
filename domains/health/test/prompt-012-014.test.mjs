import assert from 'node:assert/strict';
import test from 'node:test';

import {
  getHealthFeedRegistrations,
  getHealthSearchEntityTypes,
  getHealthSeedTargets,
} from '../src/public-information/index.ts';

test('Prompt 012 registers Health feed content types and free-service badge', () => {
  const registrations = getHealthFeedRegistrations();
  assert.equal(registrations.length, 8);
  assert.equal(registrations.find((item) => item.name === 'FreeServiceAnnouncement')?.badge, 'FREE');
});

test('Prompt 013-014 registers Health search entities and seed targets', () => {
  assert.deepEqual(getHealthSearchEntityTypes(), [
    'Facility',
    'Department',
    'Provider',
    'Service',
    'Technology',
    'HealthCamp',
  ]);
  assert.deepEqual(getHealthSeedTargets(), {
    countries: 3,
    cities: 5,
    facilities: 5,
    departments: 20,
    services: 50,
    providers: 100,
    requirements: 200,
  });
});
