import assert from 'node:assert/strict';
import test from 'node:test';

import { ANCHOR_API_ROUTE_CONTRACTS, SharedAnchorStore, getAnchorWindowContract } from '../src/anchor/index.ts';

test('Prompt 061 anchor persists exact context, quotes and exploration history', () => {
  const store = new SharedAnchorStore();
  const anchor = store.setAnchor({
    anchorId: 'a061', userId: 'u061', sourceType: 'course', sourceId: 'bsc-cs', sourceTitle: 'BSc Computer Science',
    context: { institution: 'University of Nairobi' }, requirements: [{ requirementId: 'r1', label: '4GB RAM Lenovo laptop', completed: false, category: 'Technology', businessCount: 14 }],
  }, 'u061');
  assert.equal(anchor.quotes.length, 0);
  assert.equal(anchor.requirements.length, 1);
  assert.ok(anchor.createdAt);
  assert.deepEqual(store.addExploration('a061', 'u061', '/matching/businesses'), ['/matching/businesses']);
  store.updateAnchor('a061', 'u061', { quotes: ['quote-061'] });
  assert.equal(store.getAnchor('a061', 'u061')?.quotes.length, 1);
  assert.equal(store.getAnchorByUser('u061')?.sourceTitle, 'BSc Computer Science');
  assert.equal(store.clearAnchor('a061', 'u061'), true);
});

test('Prompt 061 anchor rejects owner mismatch and invalid exploration paths', () => {
  const store = new SharedAnchorStore();
  assert.throws(() => store.setAnchor({ anchorId: 'a', userId: 'u1', sourceType: 'course', sourceId: 'c1', sourceTitle: 'Course', context: {}, requirements: [] }, 'u2'), /mismatch/);
  store.setAnchor({ anchorId: 'a', userId: 'u1', sourceType: 'course', sourceId: 'c1', sourceTitle: 'Course', context: {}, requirements: [] }, 'u1');
  assert.throws(() => store.addExploration('a', 'u1', 'relative'), /rooted/);
});

test('Prompt 061 expired anchors are not restored', () => {
  const store = new SharedAnchorStore();
  store.setAnchor({
    anchorId: 'expired-061',
    userId: 'u061',
    sourceType: 'course',
    sourceId: 'c061',
    sourceTitle: 'Expired course',
    context: {},
    requirements: [],
    expiresAt: '2000-01-01T00:00:00.000Z',
  }, 'u061');
  assert.equal(store.getAnchorByUser('u061'), undefined);
  assert.equal(store.getAnchor('expired-061', 'u061'), undefined);
});

test('Prompt 061 window and source-only API contracts match the prompt', () => {
  assert.deepEqual(getAnchorWindowContract(), { desktopWidthPx: 360, phoneMode: 'floating-pill-full-screen-sheet', collapsedShowsRequirementCount: true, closeAction: 'clearAnchor', getFullQuoteAction: 'buildQuote' });
  assert.deepEqual(ANCHOR_API_ROUTE_CONTRACTS.map((route) => `${route.method} ${route.path}`), ['GET /api/anchor', 'POST /api/anchor', 'PATCH /api/anchor', 'DELETE /api/anchor']);
  assert.ok(ANCHOR_API_ROUTE_CONTRACTS.every((route) => route.runtime === 'present-in-memory'));
});
