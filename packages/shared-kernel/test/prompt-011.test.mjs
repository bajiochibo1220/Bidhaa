import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedMatchingEngine } from '../src/matching/index.ts';
import { SharedAnchorStore } from '../src/anchor/index.ts';
import { SharedQuoteEngine } from '../src/quotes/index.ts';

test('prompt 011 matching ranks transparently and respects ownership boundaries', () => {
  const engine = new SharedMatchingEngine();
  engine.registerCandidate({ candidateId: 'job-1', direction: 'job-to-candidate', ownerUserId: 'employer-011', entityId: 'job-011', attributes: { skill: 'cardiology', location: 'Nairobi', verified: true }, available: true });
  engine.registerCandidate({ candidateId: 'job-2', direction: 'job-to-candidate', ownerUserId: 'employer-011', entityId: 'job-012', attributes: { skill: 'cardiology', location: 'Mombasa', verified: false }, available: true });

  const results = engine.match('job-to-candidate', 'person-011', { skill: 'cardiology', location: 'Nairobi' });
  assert.equal(results[0]?.candidate.candidateId, 'job-1');
  assert.equal(results[0]?.reasons.some((reason) => reason.includes('Verified')), true);
  assert.throws(() => engine.registerCandidate({ candidateId: '', direction: 'job-to-candidate', ownerUserId: '', entityId: '', attributes: {}, available: true }), /required/);
});

test('prompt 011 anchor persists only for the owner and quote stays a non-binding draft', () => {
  const anchors = new SharedAnchorStore();
  const anchor = anchors.createAnchor({ anchorId: 'anchor-011', userId: 'person-011', sourceType: 'course', sourceId: 'course-011', sourceTitle: 'Coronary care', context: { stage: 'requirements' }, requirements: [{ requirementId: 'r-1', label: 'Fasting', completed: false, category: 'health', businessCount: 4 }] }, 'person-011');
  assert.equal(anchor.sourceTitle, 'Coronary care');
  assert.equal(anchors.getAnchor('anchor-011', 'person-other'), undefined);
  anchors.addExploration('anchor-011', 'person-011', '/pharmacies');
  assert.equal(anchors.getAnchor('anchor-011', 'person-011')?.explorationHistory[0], '/pharmacies');
  assert.throws(() => anchors.addExploration('anchor-011', 'person-other', '/pharmacies'), /unauthorized/);

  const quotes = new SharedQuoteEngine();
  const quote = quotes.createQuote({ quoteId: 'quote-011', userId: 'person-011', sourceType: 'course', sourceId: 'course-011', currency: 'KES', items: [{ itemId: 'i-1', label: 'Medicine', quantity: 1, unitAmountMinor: 200000 }], serviceFeeMinor: 5000 });
  assert.equal(quote.subtotalMinor, 205000);
  assert.equal(quote.status, 'draft');
  assert.equal(quotes.getQuote('quote-011', 'person-other'), undefined);
  assert.throws(() => quotes.createQuote({ quoteId: 'bad', userId: 'person-011', sourceType: 'course', sourceId: 'course-011', currency: 'KES', items: [], serviceFeeMinor: 0 }), /one item/);
});
