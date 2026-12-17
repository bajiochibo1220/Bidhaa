import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedSearchStore, UnconfiguredSearchProviderAdapter } from '../src/search/index.ts';
import { SharedLocationStore } from '../src/location/index.ts';

test('prompt 007 universal search indexes entities, ranks transparently and aggregates category matches', async () => {
  const search = new SharedSearchStore();
  search.indexEntity({
    entityId: 'bank-001', type: 'business', title: 'Maua Bank', description: 'Community bank in Kenya', category: 'fintech',
    location: { country: 'Kenya', landmark: 'Safaricom House' }, rating: 4.8, verified: true,
    publishedAt: '2026-12-01T00:00:00.000Z', visibility: 'public', searchableText: 'maua bank kenya community banking cardiology',
  });
  search.indexEntity({
    entityId: 'bank-002', type: 'business', title: 'Coast Bank', description: 'Kenyan bank', category: 'fintech',
    rating: 4.1, verified: false, publishedAt: '2026-11-01T00:00:00.000Z', visibility: 'public', searchableText: 'coast bank kenya retail finance',
  });

  const results = search.search({ query: 'bank Kenya', category: 'fintech', nearLandmark: 'Safaricom House', limit: 10 }, new Date('2026-12-14T00:00:00.000Z'));
  assert.equal(results.length, 2);
  assert.equal(results[0].entity.entityId, 'bank-001');
  assert.equal(results[0].explanation.some((line) => line.includes('verified')), true);
  assert.deepEqual(search.autocomplete('Ma', 'fintech'), ['Maua Bank']);

  assert.equal(search.getEntity('bank-001')?.entityId, 'bank-001');
  assert.throws(() => search.indexEntity({
    entityId: '', type: 'business', title: '', description: '', category: '', publishedAt: '', visibility: 'public', verified: false, searchableText: '',
  }), /required/);

  const provider = new UnconfiguredSearchProviderAdapter();
  assert.deepEqual(await provider.search({ query: 'bank' }), { status: 'unconfigured', results: [] });
});

test('prompt 007 search denies protected entities and invalid query inputs', () => {
  const search = new SharedSearchStore();
  search.indexEntity({
    entityId: 'record-001', type: 'course', title: 'Private course', description: 'Authorized course', category: 'education',
    rating: 4, verified: true, publishedAt: '2026-12-01T00:00:00.000Z', visibility: 'authorized', searchableText: 'private course',
  });

  assert.equal(search.search({ query: 'course' }, new Date('2026-12-14T00:00:00.000Z')).length, 0);
  assert.equal(search.search({ query: 'course', requesterSubjectId: 'person-007' }, new Date('2026-12-14T00:00:00.000Z')).length, 1);
  assert.equal(search.getEntity('record-001'), undefined);
  assert.throws(() => search.search({ query: '', limit: 10 }), /required/);
  assert.throws(() => search.search({ query: 'course', limit: 0 }), /limit/);
});

test('prompt 007 location hierarchy supports landmarks and multiple near relations', () => {
  const locations = new SharedLocationStore();
  locations.addArea({ areaId: 'kenya', name: 'Kenya', level: 'country' });
  locations.addArea({ areaId: 'nairobi', name: 'Nairobi', level: 'city', parentAreaId: 'kenya' });
  locations.addLandmark({
    landmarkId: 'safaricom-house', name: 'Safaricom House', aliases: ['Safaricom HQ'], type: 'commercial',
    latitude: -1.2645, longitude: 36.8036, radiusMeters: 500, parentAreaId: 'nairobi', popularity: 100, verified: true,
  });

  const entityLocation = locations.setEntityLocation({
    entityId: 'hospital-007', administrativeAreaIds: ['kenya', 'nairobi'], latitude: -1.264, longitude: 36.803,
    plusCode: 'QH8X+XQ', what3words: 'index.home.raft', directions: 'Behind Safaricom House',
  });
  assert.equal(locations.getEntityLocation('hospital-007')?.plusCode, entityLocation.plusCode);
  locations.addEntityLandmark({ entityId: 'hospital-007', landmarkId: 'safaricom-house', relation: 'near' });
  assert.equal(locations.listEntityLandmarks('hospital-007')[0].relation, 'near');
  assert.equal(locations.findLandmarksByName('Safaricom HQ')[0].verified, true);

  assert.throws(() => locations.addArea({ areaId: 'invalid-child', name: 'Invalid', level: 'ward', parentAreaId: 'missing' }), /Unknown parent/);
  assert.throws(() => locations.setEntityLocation({ entityId: 'invalid', administrativeAreaIds: ['missing'] }), /Unknown administrative area/);
});
