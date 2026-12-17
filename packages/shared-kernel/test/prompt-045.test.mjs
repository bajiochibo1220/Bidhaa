import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SharedMediaStore,
  createMediaChunkPlan,
  validateMediaSubmission,
  MEDIA_API_CONTRACTS,
  MEDIA_HOOK_CONTRACTS,
  MEDIA_EVENTS,
  UnconfiguredMediaStorageAdapter,
} from '../src/media/index.ts';

 test('prompt 045 chunk plans are resumable and bounded', () => {
  assert.deepEqual(createMediaChunkPlan(3 * 1024 * 1024, 1024 * 1024), {
    chunkSizeBytes: 1024 * 1024,
    chunkCount: 3,
    resumable: true,
  });
  assert.deepEqual(createMediaChunkPlan(5, 2), {
    chunkSizeBytes: 2,
    chunkCount: 3,
    resumable: true,
  });
  assert.throws(() => createMediaChunkPlan(0, 1024), /positive/);
});

test('prompt 045 submission validates alt text captions privacy and public image fields', () => {
  assert.deepEqual(validateMediaSubmission({
    type: 'image', visibility: 'public', altText: 'A maize farmer in a field', caption: 'Farm harvest',
  }), { valid: true, errors: [] });
  assert.equal(validateMediaSubmission({
    type: 'image', visibility: 'public', altText: '', caption: '',
  }).valid, false);
  assert.equal(validateMediaSubmission({
    type: 'video', visibility: 'private', altText: '', caption: '',
  }).valid, true);
  assert.equal(validateMediaSubmission({
    type: 'video', visibility: 'public', altText: 'Field tour', caption: '',
  }).valid, false);
});

test('prompt 045 typed API hooks and events expose only bounded contracts', () => {
  assert.deepEqual(MEDIA_API_CONTRACTS.upload, { method: 'POST', path: '/api/media/upload' });
  assert.deepEqual(MEDIA_API_CONTRACTS.chunk, { method: 'POST', path: '/api/media/upload/chunk' });
  assert.deepEqual(MEDIA_HOOK_CONTRACTS, ['useMediaUpload', 'useMediaLibrary', 'useMedia', 'useMediaUrl']);
  assert.deepEqual(MEDIA_EVENTS, ['media.uploaded', 'media.processed', 'media.deleted']);
});

test('prompt 045 upload lifecycle integrates chunk state and privacy checks', () => {
  const media = new SharedMediaStore();
  media.addMedia({
    mediaId: 'media-045', ownerId: 'owner-045', type: 'image', url: '/media/media-045',
    sizeBytes: 3 * 1024 * 1024, mimeType: 'image/jpeg', altText: 'A local market stall',
    category: 'retail', entityId: 'listing-045', visibility: 'public', status: 'ready',
  });
  const upload = media.initiateUpload({
    ownerId: 'owner-045', mediaId: 'media-045', chunkCount: 3, resumable: true,
  }, 'upload-045');
  assert.equal(upload.resumable, true);
  assert.equal(media.receiveChunk('upload-045', 1, 'owner-045').progressPercent, 33);
  assert.equal(media.receiveChunk('upload-045', 1, 'owner-045').progressPercent, 33);
  assert.equal(media.receiveChunk('upload-045', 2, 'owner-045').progressPercent, 67);
  assert.equal(media.receiveChunk('upload-045', 3, 'owner-045').status, 'completed');
});

test('prompt 045 live storage and transform providers remain explicitly unconfigured', async () => {
  const storage = new UnconfiguredMediaStorageAdapter();
  assert.deepEqual(await storage.createUpload('owner-045', {
    ownerId: 'owner-045', type: 'document', sizeBytes: 1024, mimeType: 'application/pdf', altText: '',
    category: 'education', entityId: 'document-045', visibility: 'private', status: 'uploading',
  }), { status: 'unconfigured' });
});
