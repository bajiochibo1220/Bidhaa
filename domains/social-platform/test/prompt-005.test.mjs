import assert from 'node:assert/strict';
import test from 'node:test';

import {
  getCategoryContentTypes,
  getSocialFeedKpiTargets,
} from '../src/feed/index.ts';

test('Prompt 005 returns category-specific content type contracts', () => {
  assert.deepEqual(getCategoryContentTypes('health'), [
    'HealthTip',
    'FacilityAnnouncement',
    'FreeServiceAnnouncement',
    'HealthWarning',
    'HealthCamp',
    'MedicalVideo',
    'ServicePromotion',
    'ProductPromotion',
  ]);
  assert.equal(getCategoryContentTypes('unknown').length, 0);
});

test('Prompt 005 records KPIs only as targets and never as measured results', () => {
  const kpis = getSocialFeedKpiTargets();
  assert.equal(kpis.timeInFeedMinutesPerDay.target, '>= 8');
  assert.equal(kpis.likeRatePercent.target, '>= 5');
  assert.equal(kpis.liveMeasured, false);
  assert.equal(kpis.notes, 'Production telemetry is not configured');
});
