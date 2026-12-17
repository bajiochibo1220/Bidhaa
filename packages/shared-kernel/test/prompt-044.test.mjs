import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SharedMediaStore,
  UnconfiguredMediaStorageAdapter,
  UnconfiguredMediaCdnAdapter,
  UnconfiguredMediaTransformationAdapter,
  UnconfiguredMediaStreamingAdapter,
} from '../src/media/index.ts';

function addBaseMedia(media, overrides = {}) {
  return media.addMedia({
    mediaId: 'media-044', ownerId: 'owner-044', type: 'image', url: '/media/media-044',
    sizeBytes: 2048, mimeType: 'image/jpeg', dimensions: { width: 1280, height: 720 },
    altText: 'A product on a table', category: 'retail', entityType: 'listing', entityId: 'listing-044',
    visibility: 'public', status: 'ready', createdAt: '2026-12-14T00:00:00.000Z',
    ...overrides,
  });
}

test('prompt 044 public/private/authorized media isolation and invalid metadata', () => {
  const media = new SharedMediaStore();
  addBaseMedia(media);
  addBaseMedia(media, { mediaId: 'private-044', ownerId: 'owner-044', visibility: 'private', altText: '' });
  addBaseMedia(media, { mediaId: 'authorized-044', ownerId: 'owner-044', visibility: 'authorized', altText: '' });

  assert.equal(media.getMedia('media-044')?.mediaId, 'media-044');
  assert.equal(media.getMedia('private-044', 'owner-044')?.mediaId, 'private-044');
  assert.equal(media.getMedia('private-044', 'other-044'), undefined);
  assert.equal(media.getMedia('authorized-044')?.mediaId, undefined);
  assert.equal(media.getMedia('authorized-044', 'authenticated-044')?.mediaId, 'authorized-044');
  assert.equal(media.listMedia('owner-044', 'owner-044').length, 3);
  assert.equal(media.listMedia('owner-044', 'other-044').length, 0);

  assert.throws(() => addBaseMedia(media, { mediaId: 'bad-size', sizeBytes: -1 }), /non-negative integer/);
  assert.throws(() => addBaseMedia(media, { mediaId: 'bad-width', dimensions: { width: 0, height: 20 } }), /dimensions/);
  assert.throws(() => addBaseMedia(media, { mediaId: 'bad-type', type: 'pdf' }), /media type/);
  assert.throws(() => addBaseMedia(media, { mediaId: 'bad-public-alt', altText: '' }), /alternative text/);
});

test('prompt 044 chunk upload lifecycle is owner-authorized and resumable', () => {
  const media = new SharedMediaStore();
  const upload = media.initiateUpload({
    ownerId: 'owner-044', mediaId: 'media-044', chunkCount: 4, resumable: true,
  }, 'upload-044');

  assert.equal(upload.status, 'initiated');
  assert.equal(upload.progressPercent, 0);
  assert.equal(upload.startedAt instanceof Date, true);
  assert.equal(media.receiveChunk('upload-044', 2, 'owner-044').progressPercent, 25);
  assert.equal(media.receiveChunk('upload-044', 2, 'owner-044').progressPercent, 25);
  assert.throws(() => media.receiveChunk('upload-044', 1, 'other-044'), /unauthorized/);
  assert.throws(() => media.receiveChunk('upload-044', 0, 'owner-044'), /Invalid upload chunk/);
  assert.equal(media.receiveChunk('upload-044', 1, 'owner-044').progressPercent, 50);
  assert.equal(media.receiveChunk('upload-044', 3, 'owner-044').status, 'uploading');
  assert.equal(media.receiveChunk('upload-044', 4, 'owner-044').status, 'completed');
  assert.equal(media.getUpload('upload-044', 'owner-044')?.completedAt instanceof Date, true);
  assert.throws(() => media.receiveChunk('upload-044', 1, 'owner-044'), /completed/);
});

test('prompt 044 upload can fail, cancel, and retry without ownership transfer', () => {
  const media = new SharedMediaStore();
  media.initiateUpload({ ownerId: 'owner-044', mediaId: 'media-044', chunkCount: 3, resumable: true }, 'failed-upload');
  media.receiveChunk('failed-upload', 1, 'owner-044');

  assert.equal(media.failUpload('failed-upload', 'owner-044', 'provider timeout').status, 'failed');
  assert.equal(media.failUpload('failed-upload', 'other-044', 'x'), undefined);
  assert.equal(media.retryUpload('failed-upload', 'owner-044')?.status, 'initiated');
  assert.equal(media.retryUpload('failed-upload', 'other-044'), undefined);

  media.initiateUpload({ ownerId: 'owner-044', mediaId: 'media-044', chunkCount: 2, resumable: true }, 'cancelled-upload');
  assert.equal(media.cancelUpload('cancelled-upload', 'owner-044')?.status, 'cancelled');
  assert.throws(() => media.receiveChunk('cancelled-upload', 1, 'owner-044'), /cancelled/);
});

test('prompt 044 all live storage/CDN/transformation/streaming providers remain unconfigured', async () => {
  const media = new SharedMediaStore();
  const file = addBaseMedia(media);
  const storage = new UnconfiguredMediaStorageAdapter();
  const cdn = new UnconfiguredMediaCdnAdapter();
  const transform = new UnconfiguredMediaTransformationAdapter();
  const streaming = new UnconfiguredMediaStreamingAdapter();

  assert.deepEqual(await storage.createUpload('owner-044', {
    ownerId: 'owner-044', type: 'image', sizeBytes: 2048, mimeType: 'image/jpeg', altText: 'A product',
    category: 'retail', entityType: 'listing', entityId: 'listing-044', visibility: 'public', status: 'uploading',
  }), { status: 'unconfigured' });
  assert.deepEqual(await storage.deliver(file, undefined), { status: 'unconfigured' });
  assert.deepEqual(await cdn.deliver(file), { status: 'unconfigured' });
  assert.deepEqual(await transform.transform(file, { format: 'webp', width: 640 }), { status: 'unconfigured' });
  assert.deepEqual(await streaming.createHls(file), { status: 'unconfigured' });
});
