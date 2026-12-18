import assert from 'node:assert/strict';
import test from 'node:test';

import {
  encodeFeedCursor,
  decodeFeedCursor,
  normalizeFeedView,
  isValidFeedView,
} from '../src/feed/index.ts';

test('Prompt 007-012 core supports cursor pagination and all feed views', () => {
  const cursor = encodeFeedCursor('2026-12-18T10:00:00.000Z', 'post-1');
  assert.deepEqual(decodeFeedCursor(cursor), {
    publishedAt: '2026-12-18T10:00:00.000Z',
    id: 'post-1',
  });
  assert.equal(normalizeFeedView('for_you'), 'for_you');
  assert.equal(normalizeFeedView(undefined), 'for_you');
  assert.equal(isValidFeedView('nearby'), true);
  assert.equal(isValidFeedView('unknown'), false);
});
