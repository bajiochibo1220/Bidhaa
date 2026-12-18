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
  assert.deepEqual(getSocialCardActions('user-post'), ['like', 'comment', 'save', 'share', 'more']);
  assert.deepEqual(getSocialCardActions('product'), ['like', 'comment', 'save', 'share', 'more', 'cart', 'talk']);
  assert.deepEqual(getSocialCardActions('job'), ['like', 'comment', 'save', 'share', 'more', 'apply', 'talk']);
});

test('Prompt 004 keeps live status explicit and rejects unknown card types', () => {
  assert.deepEqual(getSocialCardActions('live'), ['like', 'comment', 'save', 'share', 'more']);
  assert.equal(isSupportedSocialCardType('unknown-card'), false);
});
