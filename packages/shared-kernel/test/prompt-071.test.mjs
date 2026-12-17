import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { FAVOURITE_API_ROUTE_CONTRACTS, FAVOURITE_HOOK_CONTRACTS, SharedFavouritesStore } from '../src/favourites/index.ts';

const read = (path) => readFileSync(new URL(`../../../${path}`, import.meta.url), 'utf8');

test('prompt 071 API and hook contracts stay source-only', () => {
  assert.deepEqual(FAVOURITE_API_ROUTE_CONTRACTS.map((route) => `${route.method} ${route.path}`), [
    'GET /api/favourites', 'POST /api/favourites', 'DELETE /api/favourites/:id',
    'PATCH /api/favourites/:id', 'GET /api/favourites/folders', 'POST /api/favourites/folders',
    'POST /api/favourites/:id/folder',
  ]);
  assert.deepEqual(FAVOURITE_HOOK_CONTRACTS, {
    useFavourites: 'filters', useAddFavourite: 'none', useRemoveFavourite: 'none',
    useFavouriteFolders: 'none', useReorderFavourites: 'none',
  });
  const store = new SharedFavouritesStore();
  store.addFavourite('person-071', 'institution', 'bank-071', { category: 'Banks', favouriteId: 'fav-071' }, '2026-12-14T10:00:00.000Z');
  assert.ok(store.listEvents('person-071').includes('favourites.added'));
});

test('prompt 071 favourites view is grouped, searchable and keyboard accessible', () => {
  const page = read('apps/web/app/favourites/page.tsx');
  const shell = read('apps/web/app/AppShell.tsx');
  assert.match(page, /My Favourites/);
  assert.match(page, /Search favourites/);
  assert.match(page, /Banks|Universities|Hospitals|Salons/);
  assert.match(page, /onDragStart|draggable/);
  assert.match(page, /Move up/);
  assert.match(page, /Move down/);
  assert.match(page, /Notes/);
  assert.match(page, /Create folder/);
  assert.match(page, /Handoff destination is not configured/);
  assert.match(shell, /href: '\/favourites'/);
});

test('prompt 071 persistence and quick actions disclose their local demo boundary', () => {
  const page = read('apps/web/app/favourites/page.tsx');
  assert.match(page, /localStorage/);
  assert.match(page, /Demo favourites are stored in this browser/);
  assert.match(page, /handoff|Handoff/);
  assert.match(page, /role="status"/);
  assert.match(page, /aria-label=/);
});
