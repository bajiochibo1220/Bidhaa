import assert from 'node:assert/strict';
import test from 'node:test';

import {
  toggleReaction,
  SOCIAL_REACTIONS,
  isSocialReaction,
  validateComment,
  validateCommentMentions,
  getShareChannels,
  getModerationReasons,
  DEFAULT_FEED_SAVE_COLLECTIONS,
  normalizeFeedSaveCollectionName,
} from '../src/feed/index.ts';

test('Prompt 029-032 toggles reactions and validates comments', () => {
  assert.equal(toggleReaction(false, 'like'), 'like');
  assert.equal(toggleReaction(true, 'like'), null);
  assert.deepEqual(SOCIAL_REACTIONS, ['like', 'love', 'support', 'celebrate', 'insightful', 'curious']);
  assert.equal(isSocialReaction('celebrate'), true);
  assert.equal(isSocialReaction('unrecognized'), false);
  assert.throws(() => validateComment('', null), /comment/i);
  assert.equal(validateComment('Helpful', null), true);
});

test('Prompt 029 allows image-only comments with up to four attachments', () => {
  assert.equal(validateComment('', null, 1), true);
  assert.equal(validateComment('Caption', null, 4), true);
  assert.throws(() => validateComment('', null, 0), /content/i);
  assert.throws(() => validateComment('Caption', null, 5), /media/i);
});

test('Prompt 029 accepts up to ten unique valid mentioned accounts', () => {
  assert.equal(validateCommentMentions(['account-1', 'account-2']), true);
  assert.throws(() => validateCommentMentions(['account-1', 'account-1']), /mentions/i);
  assert.throws(() => validateCommentMentions(['']), /mentions/i);
  assert.throws(() => validateCommentMentions(Array.from({ length: 11 }, (_, index) => `account-${index}`)), /ten/i);
});

test('Prompt 029-032 exposes share and moderation channels', () => {
  assert.deepEqual(getShareChannels(), ['feed','story','dm','whatsapp','sms','email','external','copy_link','facebook','twitter']);
  assert.ok(getModerationReasons().includes('misinformation'));
  assert.ok(getModerationReasons().includes('harassment'));
});

test('Prompt 030 exposes default save collections and normalized custom names', () => {
  assert.deepEqual(DEFAULT_FEED_SAVE_COLLECTIONS.map(({ name }) => name), ['All','Health','Education','Products','Places']);
  assert.equal(normalizeFeedSaveCollectionName('  Weekend ideas  '), 'Weekend ideas');
  assert.throws(() => normalizeFeedSaveCollectionName(' '), /collection name/i);
  assert.throws(() => normalizeFeedSaveCollectionName('Health'), /collection name/i);
  assert.throws(() => normalizeFeedSaveCollectionName('x'.repeat(41)), /collection name/i);
});
