import assert from 'node:assert/strict';
import test from 'node:test';

import { MATCH_API_ROUTE_CONTRACTS, MATCH_EVENTS, SharedMatchingEngine, createLenovoLaptopDemoMatches, getMatchingKpiTargets, useMatchContract, useMatchNotificationsContract } from '../src/matching/index.ts';

test('Prompt 059 rank is transparent and consent notifications are owner controlled', () => {
  const engine = new SharedMatchingEngine();
  engine.registerCandidate({ candidateId: 'lenovo', direction: 'requirement-to-supplier', ownerUserId: 'u059', entityId: 'tech-hub', attributes: { ram: '4GB', verified: true }, available: true });
  const matches = engine.match('requirement-to-supplier', 'u059', { ram: '4GB' });
  const ranked = engine.rank(matches);
  assert.equal(ranked.length, 1);
  assert.ok(ranked[0].transparentRanking.some((reason) => reason.includes('Verified')) || ranked[0].transparentRanking.some((reason) => reason.includes('Verification')));
  assert.deepEqual(engine.notify('u059', { userId: 'u059', consent: true, frequency: 'daily', channels: ['in-app', 'email'] }, matches), ['tech-hub:daily:in-app,email']);
  assert.deepEqual(engine.notify('u059', { userId: 'u059', consent: false, frequency: 'immediate', channels: ['push'] }, matches), []);
});

test('Prompt 059 API hooks events and latency targets are explicit', () => {
  assert.equal(MATCH_API_ROUTE_CONTRACTS.length, 4);
  assert.ok(MATCH_API_ROUTE_CONTRACTS.every((route) => route.runtime === 'present-in-memory'));
  assert.deepEqual(MATCH_EVENTS, ['match.extracted', 'match.found', 'match.notified']);
  assert.equal(useMatchContract('4GB RAM Lenovo', 'business').status, 'present-in-memory');
  assert.equal(useMatchNotificationsContract('u059').hookName, 'useMatchNotifications');
  assert.equal(useMatchNotificationsContract('u059').status, 'present-in-memory');
  assert.deepEqual(getMatchingKpiTargets(), { extractMs: '<=200ms target', matchMsFor10k: '<=500ms target', rankMs: '<=100ms target', notifyMsPerUser: '<=1000ms target' });
});

test('Prompt 059 bidirectional matching directions include all required pairs', () => {
  const engine = new SharedMatchingEngine();
  engine.registerCandidate({ candidateId: 's1', direction: 'produce-to-buyer', ownerUserId: 'u059', entityId: 'produce-1', attributes: {}, available: true });
  assert.equal(engine.match('produce-to-buyer', 'u059', {}).length, 1);
  assert.equal(engine.match('buyer-to-produce', 'u059', {}).length, 0);
});

test('Prompt 059 Lenovo E2E fixture is bounded to 14 disclosed businesses', () => {
  const fixtures = createLenovoLaptopDemoMatches();
  assert.equal(fixtures.length, 14);
  const engine = new SharedMatchingEngine();
  for (const [index, fixture] of fixtures.entries()) {
    engine.registerCandidate({
      candidateId: `lenovo-${index}`,
      direction: 'requirement-to-supplier',
      ownerUserId: 'u059',
      entityId: fixture.businessName,
      attributes: { category: 'Technology & Electronics', brand: 'Lenovo', ram: '4GB' },
      available: true,
    });
  }
  assert.equal(engine.match('requirement-to-supplier', 'u059', { category: 'Technology & Electronics', ram: '4GB' }).length, 14);
  const extracted = engine.extract('4GB RAM Lenovo laptop');
  assert.ok(extracted.attributes.includes('RAM:4GB'));
  assert.ok(extracted.entities.includes('Lenovo'));
  assert.ok(extracted.categoryHints.includes('Technology & Electronics'));
});
