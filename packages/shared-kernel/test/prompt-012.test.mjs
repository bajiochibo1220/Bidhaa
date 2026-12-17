import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedQuoteEngine } from '../src/quotes/index.ts';
import { SharedImmutableAuditLog } from '../src/audit/index.ts';
import { SharedRecommendationEngine } from '../src/recommendation/index.ts';
import { SharedFavouritesStore } from '../src/favourites/index.ts';

test('prompt 012 quote calculates totals, share links and rejects invalid amounts', () => {
  const quotes = new SharedQuoteEngine();
  const quote = quotes.createQuote({ quoteId: 'quote-012', userId: 'person-012', sourceType: 'service', sourceId: 'service-012', currency: 'KES', items: [{ itemId: 'item-1', label: 'Care', quantity: 2, unitAmountMinor: 10000 }], serviceFeeMinor: 1000, transportEstimateMinor: 500, insuranceCoverageMinor: 2000, taxMinor: 300, paymentOptions: ['provider-checkout'] });
  assert.equal(quote.subtotalMinor, 21000);
  assert.equal(quote.totalMinor, 19800);
  const shared = quotes.shareQuote('quote-012', 'person-012', 'share-012', '/quotes/quote-012', '2026-12-14T00:00:00.000Z');
  assert.equal(shared.shares[0]?.href, '/quotes/quote-012');
  assert.throws(() => quotes.shareQuote('quote-012', 'person-other', 'bad', '/quotes/quote-012'), /unauthorized/);
  assert.throws(() => quotes.createQuote({ quoteId: 'bad', userId: 'person-012', sourceType: 'service', sourceId: 'service-012', currency: 'KES', items: [], serviceFeeMinor: 0 }), /one item/);
});

test('prompt 012 audit is append-only and scoped, recommendations are consent-first, favourites are owned', () => {
  const audit = new SharedImmutableAuditLog();
  audit.append({ logId: 'log-012', actorId: 'person-012', actorType: 'person', action: 'consent.accepted', entityType: 'consent', entityId: 'consent-012', category: 'privacy', changes: { accepted: true }, ip: '127.0.0.1', device: 'browser', userAgent: 'test', metadata: {}, timestamp: '2026-12-14T00:00:00.000Z' });
  assert.equal(audit.list('self', 'person-012').length, 1);
  assert.equal(audit.list('self', 'person-other').length, 0);
  assert.throws(() => audit.append({ logId: '', actorId: '', actorType: 'person', action: '', entityType: '', entityId: '', category: '', changes: {}, ip: '', device: '', userAgent: '', metadata: {}, timestamp: '' }), /required/);

  const recommendations = new SharedRecommendationEngine();
  const entities = [{ entityId: 'one', category: 'health', location: 'Nairobi', freshnessScore: 5, qualityScore: 8 }, { entityId: 'two', category: 'retail', location: 'Nairobi', freshnessScore: 9, qualityScore: 9 }];
  assert.equal(recommendations.rank('person-012', entities, 'Nairobi')[0]?.entityId, 'two');
  recommendations.setPreferences('person-012', { consent: true, more: ['health'], less: ['retail'] });
  assert.equal(recommendations.rank('person-012', entities)[0]?.entityId, 'one');

  const favourites = new SharedFavouritesStore();
  favourites.save({ favouriteId: 'fav-012', userId: 'person-012', entityType: 'business', entityId: 'business-012', category: 'retail', savedAt: '2026-12-14T00:00:00.000Z' });
  assert.equal(favourites.list('person-012').length, 1);
  assert.equal(favourites.list('person-other').length, 0);
  assert.equal(favourites.remove('person-012', 'business', 'business-012'), true);
});
