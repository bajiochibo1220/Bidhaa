import test from 'node:test';
import assert from 'node:assert/strict';
import {
  RECOMMENDATION_ROUTE_CONTRACTS,
  RECOMMENDATION_SIGNALS,
  SharedRecommendationEngine,
} from '../src/recommendation/index.ts';

const candidate = (overrides = {}) => ({
  entityId: 'item-068',
  category: 'education',
  location: 'Nairobi',
  freshnessScore: 0.8,
  qualityScore: 0.8,
  engagementProbability: 0.5,
  interestMatch: 0.5,
  categoryAffinity: 0.5,
  locationRelevance: 0.5,
  businessRating: 4,
  followed: false,
  diversity: 0.5,
  calmness: 1,
  ...overrides,
});

test('prompt 068 ranks by transparent multi-signal quality and calmness', () => {
  const engine = new SharedRecommendationEngine();
  const candidates = [
    candidate({ entityId: 'stale-low', freshnessScore: 0.1, qualityScore: 0.3, calmness: 0.2 }),
    candidate({ entityId: 'fresh-followed', freshnessScore: 0.9, qualityScore: 0.9, followed: true, interestMatch: 0.9, businessRating: 4.8 }),
  ];
  const results = engine.recommend('person-068', 'feed', candidates, 'Nairobi');

  assert.equal(results[0].candidate.entityId, 'fresh-followed');
  assert.ok(results[0].score > results[1].score);
  assert.ok(results[0].reasons.includes('Follow graph'));
  assert.ok(results[1].reasons.includes('Reduced for calmness'));
  assert.equal(results[0].personalized, false);
});

test('prompt 068 consented preferences can personalize without cross-user leakage', () => {
  const engine = new SharedRecommendationEngine();
  engine.setPreferences('person-068', { consent: true, more: ['health'], less: [] });
  const results = engine.recommend('person-068', 'businesses', [
    candidate({ entityId: 'health-068', category: 'health', location: 'Mombasa' }),
    candidate({ entityId: 'education-068', category: 'education', location: 'Nairobi' }),
  ], 'Nairobi');

  assert.equal(results[0].candidate.entityId, 'health-068');
  assert.equal(results[0].personalized, true);
  assert.equal(engine.recommend('other-068', 'businesses', [candidate()], 'Nairobi')[0].personalized, false);
});

test('prompt 068 diversity reranks repeated categories without hiding candidates', () => {
  const engine = new SharedRecommendationEngine();
  const results = engine.recommend('person-068', 'products', [
    candidate({ entityId: 'a', category: 'retail', freshnessScore: 1, qualityScore: 1 }),
    candidate({ entityId: 'b', category: 'retail', freshnessScore: 0.95, qualityScore: 0.95 }),
    candidate({ entityId: 'c', category: 'health', freshnessScore: 0.8, qualityScore: 0.8 }),
  ], 'Nairobi');

  assert.deepEqual(results.map((result) => result.candidate.entityId), ['a', 'c', 'b']);
});

test('prompt 068 recommendation routes and signal catalogue are explicit source contracts', () => {
  assert.deepEqual(RECOMMENDATION_ROUTE_CONTRACTS.map((route) => `${route.method} ${route.path}`), [
    'GET /api/recommendations/feed',
    'GET /api/recommendations/businesses',
    'GET /api/recommendations/products',
    'GET /api/recommendations/similar/:entityType/:entityId',
  ]);
  for (const signal of ['engagement-probability', 'interest-match', 'category-affinity', 'location-relevance', 'freshness', 'quality', 'business-rating', 'follow-graph', 'diversity', 'calmness']) {
    assert.ok(RECOMMENDATION_SIGNALS.includes(signal));
  }
  assert.equal(RECOMMENDATION_ROUTE_CONTRACTS.every((route) => route.runtime === 'present-in-memory'), true);
});
