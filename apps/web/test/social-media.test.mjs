import assert from 'node:assert/strict';
import test from 'node:test';
import { getSocialMediaKind, SOCIAL_MEDIA_LIMITS, socialPostFormatFromUpload } from '../../../domains/social-platform/src/media/index.ts';
import { validateUserPostDraft } from '../../../domains/social-platform/src/feed/index.ts';

test('classifies supported social upload extensions by Cloudinary resource type', () => {
  assert.equal(getSocialMediaKind('JPG'), 'photo');
  assert.equal(getSocialMediaKind('.gif'), 'photo');
  assert.equal(socialPostFormatFromUpload('image', 'webp'), 'photo');
  assert.equal(socialPostFormatFromUpload('video', 'mp4'), 'video');
  assert.equal(getSocialMediaKind('mov'), 'video');
  assert.equal(socialPostFormatFromUpload('video', 'mov'), 'video');
  assert.equal(socialPostFormatFromUpload('video', 'm4a'), 'audio');
  assert.equal(socialPostFormatFromUpload('raw', 'pdf'), 'file');
  assert.equal(socialPostFormatFromUpload('image', 'pdf'), null);
  assert.equal(getSocialMediaKind('exe'), null);
});

test('feed upload size limits are shared and exceed the previous 50 MB cap', () => {
  assert.equal(SOCIAL_MEDIA_LIMITS.videoBytes, 400 * 1024 * 1024);
  assert.equal(SOCIAL_MEDIA_LIMITS.videoSeconds, 5 * 60 * 60);
  assert.equal(SOCIAL_MEDIA_LIMITS.audioBytes, 100 * 1024 * 1024);
  assert.equal(SOCIAL_MEDIA_LIMITS.documentBytes, 50 * 1024 * 1024);
  assert.equal(SOCIAL_MEDIA_LIMITS.commentImageBytes, 20 * 1024 * 1024);
  assert.equal(SOCIAL_MEDIA_LIMITS.commentDocumentBytes, 50 * 1024 * 1024);
});

test('customer post validation accepts audio and document attachment formats', () => {
  for (const format of ['audio', 'file']) {
    assert.doesNotThrow(() => validateUserPostDraft({ body: '', category: '', privacy: 'public', format, mediaCount: 1 }));
  }
});
