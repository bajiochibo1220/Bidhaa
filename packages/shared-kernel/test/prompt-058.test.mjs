import assert from 'node:assert/strict';
import test from 'node:test';

import { MATCH_API_ROUTE_CONTRACTS, MATCH_EVENTS, SharedMatchingEngine, useMatchContract } from '../src/matching/index.ts';

test('Prompt 058 extracts keywords entities attributes intent and category hints', () => {
  const engine = new SharedMatchingEngine();
  const extracted = engine.extract('I need a 4GB RAM Lenovo laptop for my CS course');
  assert.ok(extracted.keywords.includes('4GB'));
  assert.ok(extracted.entities.includes('Lenovo'));
  assert.ok(extracted.entities.includes('laptop'));
  assert.ok(extracted.attributes.includes('RAM:4GB'));
  assert.equal(extracted.intent, 'find');
  assert.ok(extracted.categoryHints.includes('Technology & Electronics'));
  assert.ok(extracted.categoryHints.includes('Education'));
  assert.ok(extracted.synonyms.includes('notebook'));
});

test('Prompt 058 extraction validates missing text and matching ranks owner candidates', () => {
  const engine = new SharedMatchingEngine();
  assert.throws(() => engine.extract('  '), /required/);
  engine.registerCandidate({ candidateId: 'b1', direction: 'requirement-to-supplier', ownerUserId: 'u1', entityId: 'lenovo-shop', attributes: { brand: 'Lenovo', ram: '4GB', verified: true }, available: true });
  const results = engine.match('requirement-to-supplier', 'u1', { brand: 'Lenovo', ram: '4GB' });
  assert.equal(results.length, 1);
  assert.ok(results[0].score >= 90);
  assert.ok(results[0].reasons.includes('Verified'));
});

test('Prompt 058 API and hook contracts are local runtime contracts', () => {
  assert.equal(MATCH_API_ROUTE_CONTRACTS.length, 4);
  assert.ok(MATCH_API_ROUTE_CONTRACTS.every((route) => route.runtime === 'present-in-memory'));
  assert.deepEqual(MATCH_EVENTS, ['match.extracted', 'match.found', 'match.notified']);
  assert.deepEqual(useMatchContract('laptop', 'business'), {
    hookName: 'useMatch',
    text: 'laptop',
    targetType: 'business',
    status: 'present-in-memory',
  });
});
