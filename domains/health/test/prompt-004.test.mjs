import assert from 'node:assert/strict';
import test from 'node:test';

import {
  getHealthCrossCategoryLinks,
  getHealthFeedContentTypes,
} from '../src/public-information/index.ts';

test('Prompt 004 links Health requirements to the right categories', () => {
  assert.deepEqual(getHealthCrossCategoryLinks('blood pressure monitor'), ['Technology', 'Pharmacy']);
  assert.deepEqual(getHealthCrossCategoryLinks('medical transport'), ['Automotive', 'Health']);
  assert.deepEqual(getHealthCrossCategoryLinks('post-chemo wig'), ['Beauty']);
});

test('Prompt 004 exposes the approved Health social feed content types', () => {
  assert.deepEqual(getHealthFeedContentTypes(), [
    'HealthTip',
    'FacilityAnnouncement',
    'FreeServiceAnnouncement',
    'HealthWarning',
    'HealthCamp',
    'MedicalVideo',
    'ServicePromotion',
    'ProductPromotion',
  ]);
});
