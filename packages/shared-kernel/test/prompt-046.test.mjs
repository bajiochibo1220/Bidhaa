import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterMediaLibraryItems,
  getMediaCaptionText,
  getMediaVideoActions,
} from '../../../packages/ui/src/media/index.ts';

test('prompt 046 phone media library filters all images videos and documents', () => {
  const items = [
    { id: 'i1', kind: 'image', label: 'Market stall' },
    { id: 'v1', kind: 'video', label: 'Facility tour' },
    { id: 'd1', kind: 'document', label: 'Menu' },
  ];
  assert.equal(filterMediaLibraryItems(items, 'All').length, 3);
  assert.deepEqual(filterMediaLibraryItems(items, 'Images').map((item) => item.id), ['i1']);
  assert.deepEqual(filterMediaLibraryItems(items, 'Videos').map((item) => item.id), ['v1']);
  assert.deepEqual(filterMediaLibraryItems(items, 'Docs').map((item) => item.id), ['d1']);
});

test('prompt 046 video player exposes captions and bounded social controls', () => {
  assert.equal(getMediaCaptionText('caption text'), 'Caption text');
  assert.equal(getMediaCaptionText(''), 'Caption unavailable');
  assert.deepEqual(getMediaVideoActions(), ['like', 'comment', 'share', 'save', 'facility']);
});
