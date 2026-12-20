import assert from 'node:assert/strict';
import test from 'node:test';

import {
  buildSocialFeedReturnContext,
  createSocialFeedCardLinks,
  getNearestSocialFeedSnapPoint,
  isSafeSocialFeedRoute,
} from '../src/feed/index.ts';

test('Prompt 003 builds safe profile, detail and favourite card doorways', () => {
  assert.deepEqual(createSocialFeedCardLinks('post-1', 'author-1'), {
    profileHref: '/profile/author-1',
    detailHref: '/feed/post-1',
  });
  assert.deepEqual(
    createSocialFeedCardLinks('post-2', 'facility-owner', { id: 'facility-1', category: 'health' }),
    { profileHref: '/health/facility/facility-1', detailHref: '/feed/post-2' },
  );
  assert.deepEqual(
    createSocialFeedCardLinks('post-3', 'shop-owner', { id: 'shop-1', category: 'food-dining' }),
    { profileHref: '/businesses/food-dining/shop-1', detailHref: '/feed/post-3' },
  );
});

test('Prompt 003 rejects unsafe or externally ambiguous feed routes', () => {
  assert.equal(isSafeSocialFeedRoute('/feed/post-1'), true);
  assert.equal(isSafeSocialFeedRoute('//evil.example/feed'), false);
  assert.equal(isSafeSocialFeedRoute('https://evil.example/feed'), false);
});

test('Prompt 003 preserves the exact feed return context', () => {
  assert.deepEqual(
    buildSocialFeedReturnContext('/feed/post-1', 420),
    { href: '/feed/post-1', scrollY: 420 },
  );
  assert.throws(
    () => buildSocialFeedReturnContext('/feed/post-1', -1),
    /scroll position/i,
  );
});

test('Prompt 003 saves the nearest snap point when navigation interrupts scrolling', () => {
  assert.equal(getNearestSocialFeedSnapPoint(447, [0, 500, 1000]), 500);
  assert.equal(getNearestSocialFeedSnapPoint(120, []), 120);
  assert.throws(
    () => getNearestSocialFeedSnapPoint(120, [0, Number.NaN]),
    /finite non-negative/i,
  );
});
