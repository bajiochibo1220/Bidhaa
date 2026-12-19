import assert from 'node:assert/strict';
import test from 'node:test';

import {
  getSocialCardActions,
  getSocialCardMenuActions,
  isSupportedSocialCardType,
} from '../src/feed/index.ts';

test('Prompt 013-017 card anatomy supports all 14 types and accessible menu actions', () => {
  const types = [
    'user-post','product','service','job','event','property','article','scholarship',
    'course','produce','equipment','reel','live','story',
  ];
  assert.equal(types.every(isSupportedSocialCardType), true);
  assert.deepEqual(
    getSocialCardMenuActions(),
    ['not-interested','report','block','mute','follow','unfollow'],
  );
});

test('Prompt 013-017 preserves social actions for user cards and distinct commerce actions', () => {
  assert.deepEqual(getSocialCardActions('user-post'), ['like','comment','share','favourite','save','more']);
  assert.equal(getSocialCardActions('product').includes('cart'), true);
  assert.equal(getSocialCardActions('service').includes('book'), true);
});
