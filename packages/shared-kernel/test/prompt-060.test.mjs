import assert from 'node:assert/strict';
import test from 'node:test';

import { SharedMatchingEngine, createLenovoLaptopDemoMatches, getMatchingDemoKpis } from '../src/matching/index.ts';

test('Prompt 060 Lenovo text extracts exact 4GB RAM Lenovo laptop intent', () => {
  const extracted = new SharedMatchingEngine().extract('4GB RAM Lenovo laptop');
  assert.ok(extracted.keywords.includes('4GB'));
  assert.ok(extracted.keywords.includes('RAM'));
  assert.ok(extracted.keywords.includes('Lenovo'));
  assert.ok(extracted.keywords.includes('laptop'));
  assert.ok(extracted.entities.includes('Lenovo'));
  assert.ok(extracted.entities.includes('laptop'));
  assert.ok(extracted.attributes.includes('RAM:4GB'));
  assert.ok(extracted.categoryHints.includes('Technology & Electronics'));
});

test('Prompt 060 local demo returns 14 disclosed fixtures', () => {
  const matches = createLenovoLaptopDemoMatches();
  assert.equal(matches.length, 14);
  assert.equal(matches[0].businessName, 'TechHub Ltd');
  assert.equal(matches[0].location, 'Westlands');
  assert.equal(matches[0].priceKes, 45000);
  assert.ok(matches.every((match) => match.source === 'local-prompt-fixture'));
});

test('Prompt 060 KPI values remain targets and live telemetry unresolved', () => {
  assert.deepEqual(getMatchingDemoKpis(), {
    extractAccuracy: '>=90% target', matchRelevance: '>=85% target', notificationOpen: '>=40% target',
    responseP95: '<=500ms target', measurements: 'live telemetry unresolved',
  });
});
