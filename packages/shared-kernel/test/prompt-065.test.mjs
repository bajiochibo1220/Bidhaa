import assert from 'node:assert/strict';
import test from 'node:test';

import { createPrompt065QuoteBreakdown, getQuoteDemoKpis } from '../src/quotes/index.ts';

test('Prompt 065 exact BSc CS quote breakdown totals 83,700 KES', () => {
  const quote = createPrompt065QuoteBreakdown();
  assert.equal(quote.tuitionKes, 120000);
  assert.equal(quote.requirementSubtotalKes, 58700);
  assert.equal(quote.requirements.length, 5);
  assert.equal(quote.hostelKes, 35000);
  assert.equal(quote.insuranceKes, 8000);
  assert.equal(quote.transportKes, 12000);
  assert.equal(quote.scholarshipKes, -100000);
  assert.equal(quote.helbKes, -50000);
  assert.equal(quote.totalKes, 83700);
  assert.equal(quote.source, 'local-prompt-fixture');
});

test('Prompt 065 payment labels and cross-provider intent remain source-only', () => {
  const quote = createPrompt065QuoteBreakdown();
  assert.equal(quote.requirements[0].businessName, 'TechHub Ltd');
  assert.equal(quote.requirements[4].businessName, 'BookStore');
  assert.deepEqual(getQuoteDemoKpis(), { quoteBuild: '<=2s target', accuracy: '100% fixture target', checkoutCompletion: '>=70% target', crossCategoryItems: '>=50% target', measurements: 'live telemetry unresolved' });
});
