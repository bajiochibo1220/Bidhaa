import assert from 'node:assert/strict';
import test from 'node:test';

import {
  isStoryExpired,
  validateReelDuration,
  getFeedSearchTabs,
  normalizeFeedFilters,
} from '../src/feed/index.ts';

test('Prompt 038-042 expires stories after 24 hours and validates reel duration', () => {
  assert.equal(isStoryExpired('2026-12-17T10:00:00.000Z', '2026-12-18T10:00:01.000Z'), true);
  assert.equal(isStoryExpired('2026-12-18T10:00:00.000Z', '2026-12-18T09:59:59.000Z'), false);
  assert.equal(validateReelDuration(60), true);
  assert.throws(() => validateReelDuration(61), /60 seconds/i);
});

test('Prompt 038-042 provides feed search tabs and normalized filters', () => {
  assert.ok(getFeedSearchTabs().includes('Products'));
  assert.deepEqual(normalizeFeedFilters({ category: 'health', type: 'product' }), { category: 'health', type: 'product' });
});
