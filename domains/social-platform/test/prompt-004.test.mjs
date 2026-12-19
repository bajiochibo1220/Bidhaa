import assert from 'node:assert/strict';
import test from 'node:test';

import {
  getSocialCardActions,
  isSupportedSocialCardType,
} from '../src/feed/index.ts';

const cardTypes = [
  'user-post',
  'product',
  'service',
  'job',
  'event',
  'property',
  'article',
  'scholarship',
  'course',
  'produce',
  'equipment',
  'reel',
  'live',
  'story',
];

test('Prompt 004 registers all 14 source card types', () => {
  assert.equal(cardTypes.length, 14);
  assert.equal(cardTypes.every(isSupportedSocialCardType), true);
});

test('Prompt 004 exposes social actions on every card and commerce actions only for business cards', () => {
  assert.deepEqual(getSocialCardActions('user-post'), ['like', 'comment', 'share', 'favourite', 'save', 'more']);
  assert.deepEqual(getSocialCardActions('product'), ['like', 'comment', 'share', 'favourite', 'save', 'more', 'cart', 'talk']);
  assert.deepEqual(getSocialCardActions('job'), ['like', 'comment', 'share', 'favourite', 'save', 'more', 'apply', 'talk']);
});

test('Prompt 004 keeps live status explicit and rejects unknown card types', () => {
  assert.deepEqual(getSocialCardActions('live'), ['like', 'comment', 'share', 'favourite', 'save', 'more']);
  assert.equal(isSupportedSocialCardType('unknown-card'), false);
});
