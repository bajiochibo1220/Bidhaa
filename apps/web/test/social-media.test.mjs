import assert from 'node:assert/strict';
import test from 'node:test';
import { getSocialMediaKind, socialPostFormatFromUpload } from '../../../domains/social-platform/src/media/index.ts';
import { validateUserPostDraft } from '../../../domains/social-platform/src/feed/index.ts';

test('classifies supported social upload extensions by Cloudinary resource type', () => {
  assert.equal(getSocialMediaKind('JPG'), 'photo');
  assert.equal(getSocialMediaKind('.gif'), 'photo');
  assert.equal(socialPostFormatFromUpload('image', 'webp'), 'photo');
  assert.equal(socialPostFormatFromUpload('video', 'mp4'), 'video');
  assert.equal(socialPostFormatFromUpload('video', 'm4a'), 'audio');
  assert.equal(socialPostFormatFromUpload('raw', 'pdf'), 'file');
  assert.equal(socialPostFormatFromUpload('image', 'pdf'), null);
  assert.equal(getSocialMediaKind('exe'), null);
});

test('customer post validation accepts audio and document attachment formats', () => {
  for (const format of ['audio', 'file']) {
    assert.doesNotThrow(() => validateUserPostDraft({ body: '', category: '', privacy: 'public', format, mediaCount: 1 }));
  }
});
