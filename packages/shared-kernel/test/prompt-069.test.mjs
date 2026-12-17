import test from 'node:test';
import assert from 'node:assert/strict';
import {
  RECOMMENDATION_HOOK_CONTRACTS,
  SharedRecommendationEngine,
  getRecommendationKpiTargets,
} from '../src/recommendation/index.ts';

const candidate = (overrides = {}) => ({
  entityId: 'item-069', category: 'health', location: 'Nairobi', freshnessScore: 0.8, qualityScore: 0.8,
  typicalActiveTime: 'evening', ...overrides,
});

test('prompt 069 refuses behavioral history without consent and learns after opt-in', () => {
  const engine = new SharedRecommendationEngine();
  assert.equal(engine.recordActivity('person-069', { action: 'like', category: 'health', location: 'Nairobi', occurredAt: '2026-12-14T19:00:00.000Z' }), false);
  assert.equal(engine.getBehaviorSummary('person-069'), undefined);

  engine.setPreferences('person-069', { consent: true, more: [], less: [] });
  for (const action of ['like', 'comment', 'share', 'save', 'click']) {
    assert.equal(engine.recordActivity('person-069', { action, category: 'health', location: 'Nairobi', occurredAt: '2026-12-14T19:00:00.000Z' }), true);
  }
  const summary = engine.getBehaviorSummary('person-069');
  assert.equal(summary.categoryCounts.health, 5);
  assert.equal(summary.locationCounts.Nairobi, 5);
  assert.equal(summary.timeOfDayCounts.evening, 5);
});

test('prompt 069 why-this and more/less controls are user-scoped', () => {
  const engine = new SharedRecommendationEngine();
  engine.setPreferences('person-069', { consent: true, more: ['health'], less: ['retail'] });
  const results = engine.recommend('person-069', 'feed', [
    candidate({ entityId: 'health-069', category: 'health' }),
    candidate({ entityId: 'retail-069', category: 'retail' }),
  ], 'Nairobi');
  assert.equal(results.length, 1);
  assert.ok(engine.whyThis('person-069', results[0]).length > 0);
  engine.setMore('person-069', 'education');
  engine.setLess('person-069', 'health');
  assert.deepEqual(engine.getPreferences('person-069').more, ['education']);
  assert.deepEqual(engine.getPreferences('person-069').less, ['retail', 'health']);
  assert.deepEqual(engine.getPreferences('other-069').more, []);
});

test('prompt 069 reset and opt-out clear history and preserve fallback recommendations', () => {
  const engine = new SharedRecommendationEngine();
  engine.setPreferences('person-069', { consent: true, more: ['health'], less: [] });
  engine.recordActivity('person-069', { action: 'like', category: 'health', location: 'Nairobi', occurredAt: '2026-12-14T19:00:00.000Z' });
  engine.resetHistory('person-069');
  assert.equal(engine.getBehaviorSummary('person-069'), undefined);
  assert.equal(engine.getPreferences('person-069').consent, false);

  const results = engine.recommend('person-069', 'feed', [candidate(), candidate({ entityId: 'elsewhere', location: 'Mombasa' })], 'Nairobi');
  assert.equal(results.length, 1);
  assert.equal(results[0].personalized, false);
  assert.ok(results[0].reasons.includes('Not personalized'));
  assert.equal(engine.optOut('person-069').consent, false);
});

test('prompt 069 hooks and KPI targets are source contracts, not live measurements', () => {
  assert.deepEqual(RECOMMENDATION_HOOK_CONTRACTS, { useRecommendations: 'type', useResetRecommendations: 'none' });
  assert.deepEqual(getRecommendationKpiTargets(), {
    relevance: '>=40% target', diversity: '>=3 categories target', freshness: '>=30% within 24h target', response: '<=300ms target', measurements: 'live telemetry unresolved',
  });
});
