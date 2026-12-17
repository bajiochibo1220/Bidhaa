import test from 'node:test';
import assert from 'node:assert/strict';
import { FAVOURITE_API_ROUTE_CONTRACTS, FAVOURITE_ENTITY_TYPES, SharedFavouritesStore } from '../src/favourites/index.ts';

const favourite = (overrides = {}) => ({
  favouriteId: 'fav-070', userId: 'person-070', entityType: 'institution', entityId: 'bank-070',
  category: 'Banks', customLabel: 'Main bank', order: 0, notes: 'Salary account', savedAt: '2026-12-14T10:00:00.000Z',
  ...overrides,
});

test('prompt 070 supports the declared favourite entity types and CRUD journey', () => {
  const store = new SharedFavouritesStore();
  assert.deepEqual(FAVOURITE_ENTITY_TYPES, ['institution', 'business', 'provider', 'course', 'scholarship', 'product', 'service', 'event', 'job', 'location']);
  const saved = store.addFavourite('person-070', 'institution', 'bank-070', { favouriteId: 'fav-070', category: 'Banks', customLabel: 'Main bank', notes: 'Salary account' }, '2026-12-14T10:00:00.000Z');
  assert.equal(saved.customLabel, 'Main bank');
  assert.equal(store.removeFavourite('person-070', saved.favouriteId), true);
  assert.equal(store.listFavourites('person-070').length, 0);
  assert.throws(() => store.addFavourite('person-070', 'unknown', 'x', { category: 'Other' }), /entity type/i);
});

test('prompt 070 folders, membership, search, filters and stable reorder are owner-scoped', () => {
  const store = new SharedFavouritesStore();
  const folder = store.createFolder({ folderId: 'folder-070', userId: 'person-070', name: 'Quick access', icon: 'star', order: 0 });
  const first = store.save(favourite({ favouriteId: 'fav-070-a', entityId: 'bank-a', order: 0 }));
  const second = store.save(favourite({ favouriteId: 'fav-070-b', entityId: 'uni-b', category: 'Universities', order: 1 }));
  store.addToFolder('person-070', first.favouriteId, folder.folderId);
  assert.equal(store.listFolders('person-070')[0].name, 'Quick access');
  assert.equal(store.listFavourites('person-070', { category: 'Banks', folderId: folder.folderId })[0].favouriteId, first.favouriteId);
  assert.equal(store.searchFavourites('person-070', 'salary')[0].entityId, 'bank-a');
  assert.deepEqual(store.reorderFavourites('person-070', [second.favouriteId, first.favouriteId]).map((item) => item.favouriteId), [second.favouriteId, first.favouriteId]);
  assert.throws(() => store.addToFolder('other-070', first.favouriteId, folder.folderId), /unauthorized|unknown/i);
  assert.throws(() => store.reorderFavourites('person-070', [first.favouriteId, first.favouriteId]), /unique|complete/i);
});

test('prompt 070 API routes are present in-memory contracts', () => {
  assert.equal(FAVOURITE_API_ROUTE_CONTRACTS.length, 7);
  assert.ok(FAVOURITE_API_ROUTE_CONTRACTS.every((route) => route.runtime === 'present-in-memory'));
});
