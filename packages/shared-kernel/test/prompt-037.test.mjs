import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedSearchStore, UnconfiguredSearchProviderAdapter } from '../src/search/index.ts';

function indexFixture(search) {
  search.indexEntity({
    entityId: 'bank-037',
    type: 'business',
    title: 'Maua Bank',
    description: 'Community banking and retail finance',
    category: 'fintech',
    keywords: ['bank', 'payments'],
    synonyms: ['financial institution'],
    location: { country: 'Kenya', region: 'Nairobi', landmark: 'Safaricom House', latitude: -1.2645, longitude: 36.8036 },
    locationText: 'Nairobi, Kenya',
    rating: 4.8,
    price: { currency: 'KES', amount: 0 },
    imageUrl: 'https://example.invalid/maua-bank.png',
    extras: { branchCount: 12 },
    verified: true,
    publishedAt: '2026-12-01T00:00:00.000Z',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-10T00:00:00.000Z',
    visibility: 'public',
    searchableText: 'maua bank kenya community banking retail finance safaricom house',
  });
}

test('prompt 037 universal search supports typo and synonym matching with transparent ranking', () => {
  const search = new SharedSearchStore();
  indexFixture(search);

  const typo = search.search({ query: 'Maau', category: 'fintech', limit: 10 }, new Date('2026-12-14T00:00:00.000Z'));
  assert.equal(typo.length, 1);
  assert.equal(typo[0].entity.entityId, 'bank-037');
  assert.equal(typo[0].explanation.some((line) => line.includes('typo-tolerant')), true);

  const synonym = search.search({ query: 'financial institution', category: 'fintech' }, new Date('2026-12-14T00:00:00.000Z'));
  assert.equal(synonym.length, 1);
  assert.equal(synonym[0].explanation.some((line) => line.includes('synonym match')), true);

  const ranked = search.search({ query: 'Maua bank', category: 'fintech' }, new Date('2026-12-14T00:00:00.000Z'));
  assert.equal(ranked[0].entity.category, 'fintech');
  assert.equal(ranked[0].explanation.some((line) => line.includes('title match')), true);
  assert.equal(ranked[0].explanation.some((line) => line.includes('verified')), true);
  assert.equal(ranked[0].explanation.some((line) => line.includes('recency considered')), true);
});

test('prompt 037 filters category, type and location and aggregates in one search contract', () => {
  const search = new SharedSearchStore();
  indexFixture(search);
  search.indexEntity({
    entityId: 'clinic-037', type: 'service', title: 'Maua Clinic', description: 'Community health care', category: 'health',
    keywords: ['clinic'], synonyms: ['health centre'], location: { country: 'Kenya', region: 'Nairobi', landmark: 'Kencom' },
    locationText: 'Nairobi, Kenya', verified: true, publishedAt: '2026-12-10T00:00:00.000Z', visibility: 'public', searchableText: 'maua clinic kenya community health care',
  });

  assert.deepEqual(search.discoverAcrossCategories({ query: 'maua' }, new Date('2026-12-14T00:00:00.000Z')).map((result) => result.entity.category).sort(), ['fintech', 'health']);
  assert.equal(search.search({ query: 'maua', category: 'fintech' }).length, 1);
  assert.equal(search.search({ query: 'maua', type: 'service' }).length, 1);
  const landmarkRanked = search.search({ query: 'maua', country: 'Kenya', region: 'Nairobi', nearLandmark: 'Safaricom House' });
  assert.equal(landmarkRanked.length, 2);
  assert.equal(landmarkRanked[0].entity.entityId, 'bank-037');
  assert.equal(search.search({ query: 'maua', locationText: 'Nairobi' }).length, 2);
});

test('prompt 037 rejects invalid input and protects public, authenticated and authorized visibility', () => {
  const search = new SharedSearchStore();
  indexFixture(search);
  search.indexEntity({ entityId: 'login-037', type: 'course', title: 'Member course', description: 'Private member course', category: 'education', publishedAt: '2026-12-10T00:00:00.000Z', visibility: 'authenticated', searchableText: 'member course', verified: false });
  search.indexEntity({ entityId: 'role-037', type: 'post', title: 'Restricted post', description: 'Authorized role post', category: 'social', publishedAt: '2026-12-10T00:00:00.000Z', visibility: 'authorized', searchableText: 'restricted post', verified: false });

  assert.equal(search.search({ query: 'member' }).length, 0);
  assert.equal(search.search({ query: 'member', requesterSubjectId: 'person-037' }).length, 1);
  assert.equal(search.search({ query: 'restricted' }).length, 0);
  assert.equal(search.search({ query: 'restricted', requesterSubjectId: 'person-037' }).length, 1);
  assert.equal(search.getEntity('login-037'), undefined);
  assert.equal(search.getEntity('role-037', 'person-037')?.entityId, 'role-037');
  assert.throws(() => search.search({ query: '' }), /required/);
  assert.throws(() => search.search({ query: 'maua', limit: 101 }), /limit/);
  assert.throws(() => search.indexEntity({ entityId: 'bad', type: 'post', title: '', description: '', category: '', publishedAt: '', visibility: 'public', verified: false, searchableText: '' }), /required/);
});

test('prompt 037 keeps external Meilisearch boundaries explicit and missing provider data unconfigured', async () => {
  const search = new SharedSearchStore();
  const provider = new UnconfiguredSearchProviderAdapter();

  assert.deepEqual(await provider.index({ entityId: 'none', type: 'post', title: 'Missing provider', description: '', category: 'social', publishedAt: '2026-12-14T00:00:00.000Z', visibility: 'public', verified: false, searchableText: 'missing provider' }), { status: 'unconfigured' });
  assert.deepEqual(await provider.search({ query: 'missing' }), { status: 'unconfigured', results: [] });
  assert.equal(search.search({ query: 'missing' }).length, 0);
});
