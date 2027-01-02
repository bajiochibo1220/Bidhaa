import assert from 'node:assert/strict';
import test from 'node:test';
import { getSocialMediaKind, SOCIAL_MEDIA_LIMITS, socialPostFormatFromUpload } from '../../../domains/social-platform/src/media/index.ts';
import { validateUserPostDraft } from '../../../domains/social-platform/src/feed/index.ts';
import { confirmSocialAsset, getCloudinaryImageDeliveryUrl } from '../app/social-media.ts';
import { getFeedMediaFit } from '../app/feed-media-fit.ts';
import { uploadSocialAsset } from '../app/social-upload.ts';

test('feed media uses cover only when its aspect ratio closely matches the mobile viewport', () => {
  assert.equal(getFeedMediaFit(526 / 1176, 390 / 844), 'cover');
  assert.equal(getFeedMediaFit(526 / 1176, 430 / 932), 'cover');
  assert.equal(getFeedMediaFit(9 / 16, 390 / 844), 'cover');
  assert.equal(getFeedMediaFit(9 / 16, 768 / 1024), 'cover');
  assert.equal(getFeedMediaFit(738 / 985, 390 / 844), 'contain');
  assert.equal(getFeedMediaFit(526 / 1176, 768 / 1024), 'contain');
  assert.equal(getFeedMediaFit(16 / 9, 390 / 844), 'contain');
  assert.equal(getFeedMediaFit(0, 390 / 844), 'contain');
});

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

test('feed video and audio upload limits are shared across clients and APIs', () => {
  assert.equal(SOCIAL_MEDIA_LIMITS.videoBytes, 500 * 1024 * 1024);
  assert.equal(SOCIAL_MEDIA_LIMITS.videoSeconds, 8 * 60 * 60);
  assert.equal(SOCIAL_MEDIA_LIMITS.audioBytes, 100 * 1024 * 1024);
  assert.equal(SOCIAL_MEDIA_LIMITS.audioSeconds, 5 * 60);
  assert.equal(SOCIAL_MEDIA_LIMITS.documentBytes, 50 * 1024 * 1024);
  assert.equal(SOCIAL_MEDIA_LIMITS.commentImageBytes, 20 * 1024 * 1024);
  assert.equal(SOCIAL_MEDIA_LIMITS.commentDocumentBytes, 50 * 1024 * 1024);
});

test('Cloudinary feed images are resized without cropping and non-Cloudinary URLs stay unchanged', () => {
  assert.equal(
    getCloudinaryImageDeliveryUrl('https://res.cloudinary.com/sample/image/upload/v123/bidhaalink/photo.jpg', 1280),
    'https://res.cloudinary.com/sample/image/upload/f_auto,q_auto:eco,w_1280,h_1280,c_limit/v123/bidhaalink/photo.jpg',
  );
  const externalImage = 'https://images.example.test/profile.jpg';
  assert.equal(getCloudinaryImageDeliveryUrl(externalImage, 160), externalImage);
});

test('media confirmation retries transient provider-processing responses', async () => {
  const originalFetch = globalThis.fetch;
  let attempts = 0;
  globalThis.fetch = async () => {
    attempts += 1;
    return attempts === 1
      ? Response.json({ code: 'MEDIA_PROCESSING', error: 'Still processing.' }, { status: 503 })
      : Response.json({ mediaUrl: 'https://res.cloudinary.com/sample/video/upload/v1/post.mp4', resourceType: 'video' });
  };
  try {
    const asset = await confirmSocialAsset({ publicId: 'bidhaalink/social/post', resourceType: 'video' });
    assert.equal(asset.resourceType, 'video');
    assert.equal(attempts, 2);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('media confirmation does not retry a real video-duration rejection', async () => {
  const originalFetch = globalThis.fetch;
  let attempts = 0;
  globalThis.fetch = async () => {
    attempts += 1;
    return Response.json({ error: 'Videos can be up to eight hours long.' }, { status: 400 });
  };
  try {
    await assert.rejects(
      confirmSocialAsset({ publicId: 'bidhaalink/social/post', resourceType: 'video' }),
      /Videos can be up to eight hours long\./u,
    );
    assert.equal(attempts, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('customer post validation accepts audio and document attachment formats', () => {
  for (const format of ['audio', 'file']) {
    assert.doesNotThrow(() => validateUserPostDraft({ body: '', category: '', privacy: 'public', format, mediaCount: 1 }));
  }
});

test('500 MB videos upload in retryable chunks and complete on the final chunk', async () => {
  const size = SOCIAL_MEDIA_LIMITS.videoBytes;
  const chunkSize = 20 * 1024 * 1024;
  const lastChunkStart = size - chunkSize;
  const file = {
    size,
    type: 'video/mp4',
    name: 'long-video.mp4',
    slice: () => new Blob(['chunk'], { type: 'video/mp4' }),
  };
  const ranges = [];
  const progress = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (_url, options) => {
    const range = new Headers(options?.headers).get('Content-Range');
    ranges.push(range);
    return new Response(JSON.stringify({ public_id: 'bidhaalink/social/test', done: range === `bytes ${lastChunkStart}-${size - 1}/${size}` }), {
      headers: { 'content-type': 'application/json' },
    });
  };
  try {
    const publicId = await uploadSocialAsset({
      uploadUrl: 'https://upload.example.test/video/upload',
      file,
      apiKey: 'test',
      signature: 'test',
      parameters: { public_id: 'bidhaalink/social/test' },
      onProgress: (percent) => progress.push(percent),
    });
    assert.equal(publicId, 'bidhaalink/social/test');
    assert.equal(ranges.length, 25);
    assert.equal(ranges[0], `bytes 0-${chunkSize - 1}/${size}`);
    assert.equal(ranges.at(-1), `bytes ${lastChunkStart}-${size - 1}/${size}`);
    assert.equal(progress.at(-1), 100);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
