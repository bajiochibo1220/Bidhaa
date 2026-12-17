import assert from 'node:assert/strict';
import test from 'node:test';

import {
  DEFAULT_SAFETY_PRIVACY_PREFERENCES,
  parseSafetyPrivacyPreferences,
} from '../src/trust-safety/settings.ts';

test('Prompt 4 defaults profile and location settings to private and off', () => {
  assert.deepEqual(DEFAULT_SAFETY_PRIVACY_PREFERENCES, {
    profileVisibility: 'private',
    locationSharing: 'off',
    sensitiveContent: 'hide',
    serviceNotifications: true,
    marketingPromotions: false,
  });
});

test('Prompt 4 settings updates preserve defaults and reject identity or invalid preference fields', () => {
  assert.deepEqual(parseSafetyPrivacyPreferences({ marketingPromotions: true }), {
    ...DEFAULT_SAFETY_PRIVACY_PREFERENCES,
    marketingPromotions: true,
  });
  assert.throws(() => parseSafetyPrivacyPreferences({ subjectRef: 'another-user' }), /unexpected/i);
  assert.throws(() => parseSafetyPrivacyPreferences({ profileVisibility: 'world' }), /preference value is invalid/i);
  assert.throws(() => parseSafetyPrivacyPreferences({ serviceNotifications: 'false' }), /must be a boolean/i);
});
