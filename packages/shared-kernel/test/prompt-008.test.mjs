import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedMediaStore, UnconfiguredMediaStorageAdapter } from '../src/media/index.ts';
import { SharedNavigationShell } from '../src/navigation/index.ts';

test('prompt 008 media ownership, public accessibility and private isolation', async () => {
  const media = new SharedMediaStore();
  const image = media.addMedia({
    mediaId: 'media-008', ownerId: 'person-008', type: 'image', url: '/private/media-008',
    sizeBytes: 1024, mimeType: 'image/jpeg', dimensions: { width: 800, height: 600 }, altText: 'Clinic exterior',
    category: 'health', entityId: 'clinic-008', visibility: 'private',
  });

  assert.equal(media.getMedia(image.mediaId, 'person-008')?.mediaId, 'media-008');
  assert.equal(media.getMedia(image.mediaId, 'person-other'), undefined);
  assert.equal(media.listMedia('person-008', 'person-008').length, 1);
  assert.equal(media.listMedia('person-008', 'person-other').length, 0);
  assert.throws(() => media.addMedia({
    mediaId: 'public-invalid', ownerId: 'business-008', type: 'image', url: '/bad', sizeBytes: 1,
    mimeType: 'image/png', altText: '', category: 'retail', entityId: 'item-008', visibility: 'public',
  }), /alternative text/);

  const adapter = new UnconfiguredMediaStorageAdapter();
  assert.deepEqual(await adapter.createUpload('person-008', {
    ownerId: 'person-008', type: 'image', sizeBytes: 1024, mimeType: 'image/jpeg', altText: 'Clinic exterior', category: 'health', entityId: 'clinic-008', visibility: 'private',
  }), { status: 'unconfigured' });
});

test('prompt 008 resumable chunk uploads track progress and reject unauthorized or invalid chunks', () => {
  const media = new SharedMediaStore();
  const upload = media.initiateUpload({
    ownerId: 'person-008', mediaId: 'media-resume-008', chunkCount: 4, resumable: true,
  }, 'upload-008');

  assert.equal(upload.status, 'initiated');
  assert.equal(media.receiveChunk(upload.uploadId, 1, 'person-008').progressPercent, 25);
  assert.equal(media.receiveChunk(upload.uploadId, 2, 'person-008').progressPercent, 50);
  assert.throws(() => media.receiveChunk(upload.uploadId, 5, 'person-008'), /Invalid upload chunk/);
  assert.throws(() => media.receiveChunk(upload.uploadId, 3, 'person-other'), /unauthorized/);
  assert.equal(media.receiveChunk(upload.uploadId, 3, 'person-008').status, 'uploading');
  assert.equal(media.receiveChunk(upload.uploadId, 4, 'person-008').status, 'completed');
  assert.equal(media.getUpload(upload.uploadId, 'person-other'), undefined);
});

test('prompt 008 navigation shell exposes route/category contracts and default-denies protected routes', () => {
  const navigation = new SharedNavigationShell();
  navigation.registerDestination({ routeId: 'feed', label: 'Feed', href: '/feed', category: 'social', requiresAuth: true, icon: 'feed' });
  navigation.registerDestination({ routeId: 'directory', label: 'Directory', href: '/directory', category: 'public', requiresAuth: false, icon: 'directory' });

  assert.equal(navigation.resolveDestination('feed', { breadcrumbs: [] }), undefined);
  assert.equal(navigation.resolveDestination('feed', { authenticatedSubjectId: 'person-008', breadcrumbs: [] })?.href, '/feed');
  assert.equal(navigation.listDestinations({ authenticatedSubjectId: 'person-008', activeCategory: 'public', breadcrumbs: [] }).length, 1);
  assert.equal(navigation.safeBreadcrumbs([{ label: 'Home', href: '/home' }, { label: 'Invalid', href: 'relative' }]).length, 1);
  assert.throws(() => navigation.registerDestination({ routeId: 'bad', label: 'Bad', href: 'relative', category: 'test', requiresAuth: false }), /rooted/);
});
