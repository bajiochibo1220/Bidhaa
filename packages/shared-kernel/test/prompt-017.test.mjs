import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedSearchStore } from '../src/search/index.ts';

test('prompt 017 discovers public results across categories through one search contract', () => {
  const search = new SharedSearchStore();
  search.indexEntity({
    entityId: 'bank-017', type: 'business', title: 'Community Bank', description: 'Payments and finance', category: 'fintech',
    rating: 4.5, verified: true, publishedAt: '2026-12-01T00:00:00.000Z', visibility: 'public', searchableText: 'community bank payments finance',
  });
  search.indexEntity({
    entityId: 'clinic-017', type: 'service', title: 'Community Clinic', description: 'Primary care', category: 'health',
    rating: 4.7, verified: true, publishedAt: '2026-12-10T00:00:00.000Z', visibility: 'public', searchableText: 'community clinic primary care',
  });

  const results = search.discoverAcrossCategories({ query: 'community', limit: 20 }, new Date('2026-12-14T00:00:00.000Z'));
  assert.deepEqual(results.map((result) => result.entity.category).sort(), ['fintech', 'health']);
  assert.equal(results.every((result) => result.entity.visibility === 'public'), true);
});

test('prompt 017 discovery denies protected and invalid records', () => {
  const search = new SharedSearchStore();
  search.indexEntity({
    entityId: 'private-017', type: 'course', title: 'Private course', description: 'Restricted course', category: 'education',
    verified: true, publishedAt: '2026-12-10T00:00:00.000Z', visibility: 'authorized', searchableText: 'private course',
  });

  assert.equal(search.discoverAcrossCategories({ query: 'private' }, new Date('2026-12-14T00:00:00.000Z')).length, 0);
  assert.throws(() => search.discoverAcrossCategories({ query: '' }), /required/);
});
