import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { QUOTE_API_ROUTE_CONTRACTS, QUOTE_EVENTS, SharedQuoteEngine, useBuildQuoteContract, useCheckoutQuoteContract, useQuoteContract } from '../src/quotes/index.ts';

test('Prompt 064 builds BSc CS quote and adjusts quantity while one quote stays owner scoped', () => {
  const engine = new SharedQuoteEngine();
  const quote = engine.createQuote({ quoteId: 'q064', userId: 'u064', sourceType: 'course', sourceId: 'bsc-cs', currency: 'KES', items: [{ itemId: 'tuition', label: 'Tuition', quantity: 1, unitAmountMinor: 28000000 }], serviceFeeMinor: 500000, transportEstimateMinor: 0, insuranceCoverageMinor: 0, taxMinor: 0, paymentOptions: ['wallet', 'mpesa', 'financing'] });
  assert.equal(quote.totalMinor, 28500000);
  const adjusted = engine.adjustQuantity('q064', 'u064', 'tuition', 2);
  assert.equal(adjusted.totalMinor, 56500000);
  assert.equal(engine.getQuote('q064', 'other')?.status, undefined);
  assert.throws(() => engine.adjustQuantity('q064', 'u064', 'laptop', 0), /positive integer/);
});

test('Prompt 064 checkout never fabricates payment success', () => {
  const engine = new SharedQuoteEngine();
  engine.createQuote({ quoteId: 'q064c', userId: 'u064', sourceType: 'course', sourceId: 'bsc-cs', currency: 'KES', items: [{ itemId: 'laptop', label: 'Laptop', quantity: 1, unitAmountMinor: 4500000 }], serviceFeeMinor: 500000, paymentOptions: ['wallet', 'mpesa', 'financing'] });
  assert.deepEqual(engine.checkoutQuote('q064c', 'u064', 'wallet'), { status: 'blocked', reason: 'live-payment-runtime-unconfigured', quoteId: 'q064c' });
  assert.throws(() => engine.checkoutQuote('q064c', 'u064', 'insurance'), /unavailable/);
});

test('Prompt 064 add and swap actions preserve one owner-scoped draft quote', () => {
  const engine = new SharedQuoteEngine();
  engine.createQuote({ quoteId: 'q064a', userId: 'u064', sourceType: 'course', sourceId: 'bsc-cs', currency: 'KES', items: [{ itemId: 'laptop', label: 'Laptop', quantity: 1, unitAmountMinor: 4500000 }], serviceFeeMinor: 500000, paymentOptions: ['wallet'] });
  const withFlash = engine.addItem('q064a', 'u064', { itemId: 'flash', label: 'Flash drive', quantity: 1, unitAmountMinor: 120000 });
  assert.equal(withFlash.items.length, 2);
  const swapped = engine.swapBusiness('q064a', 'u064', 'laptop', { businessId: 'better-laptop', businessName: 'Better Laptop', location: 'CBD', price: 4200000 });
  assert.equal(swapped.items[0].businessName, 'Better Laptop');
  assert.equal(swapped.totalMinor, 4820000);
});

test('Prompt 064 quote APIs hooks events and Prisma contracts are exact', () => {
  assert.equal(QUOTE_API_ROUTE_CONTRACTS.length, 6);
  assert.ok(QUOTE_API_ROUTE_CONTRACTS.every((route) => route.runtime === 'present-in-memory'));
  assert.deepEqual(QUOTE_EVENTS, ['quote.built', 'quote.finalized', 'quote.paid', 'quote.shared', 'quote.expired']);
  assert.equal(useQuoteContract('q064').hookName, 'useQuote');
  assert.equal(useQuoteContract('q064').status, 'present-in-memory');
  assert.equal(useBuildQuoteContract().hookName, 'useBuildQuote');
  assert.equal(useCheckoutQuoteContract().hookName, 'useCheckoutQuote');
  const schema = fs.readFileSync(new URL('../../database/prisma/schema.prisma', import.meta.url), 'utf8');
  assert.match(schema, /model Quote \{/);
  assert.match(schema, /model QuoteShare \{/);
  assert.match(schema, /enum QuoteStatus \{/);
});
