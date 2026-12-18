import assert from 'node:assert/strict';
import test from 'node:test';

import {
  buildSocialFeedReturnContext,
  createSocialFeedCardLinks,
  isSafeSocialFeedRoute,
} from '../src/feed/index.ts';

test('Prompt 003 builds safe profile, detail and favourite card doorways', () => {
  assert.deepEqual(createSocialFeedCardLinks('post-1', 'author-1'), {
    profileHref: '/profile/author-1',
    detailHref: '/feed/post-1',
  });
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
