import assert from 'node:assert/strict';
import test from 'node:test';

import { SharedQuoteEngine, getQuoteEngineContract } from '../src/quotes/index.ts';

test('Prompt 063 quote engine bundles items, fee and one total', () => {
  const engine = new SharedQuoteEngine();
  const quote = engine.createQuote({ quoteId: 'q063', userId: 'u063', sourceType: 'course', sourceId: 'bsc-cs', currency: 'KES', items: [{ itemId: 'laptop', label: 'Laptop', quantity: 1, unitAmountMinor: 4500000 }, { itemId: 'flash', label: 'Flash drive', quantity: 1, unitAmountMinor: 120000 }], serviceFeeMinor: 500000, transportEstimateMinor: 1200000, insuranceCoverageMinor: 800000, taxMinor: 0, paymentOptions: ['wallet', 'mpesa'] });
  assert.equal(quote.subtotalMinor, 5120000);
  assert.equal(quote.totalMinor, 5520000);
  assert.equal(quote.status, 'draft');
  assert.equal(getQuoteEngineContract().purpose, 'Bundle all requirements and service fee into one quote, one payment, and one confirmation');
});

test('Prompt 063 live payment and confirmation remain explicitly absent', () => {
  assert.deepEqual(getQuoteEngineContract(), { goIn: '/kernel/quote-engine', purpose: 'Bundle all requirements and service fee into one quote, one payment, and one confirmation', runtime: 'present-in-memory', livePaymentRuntime: 'absent-source-only' });
});
