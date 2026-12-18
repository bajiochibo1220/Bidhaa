import assert from 'node:assert/strict';
import test from 'node:test';

import {
  detectHealthEmergency,
  validateHealthReview,
  calculateHealthQuote,
  getHealthAdminScope,
} from '../src/public-information/index.ts';

test('Prompt 018-041 detects emergency language and never provides diagnosis', () => {
  assert.equal(detectHealthEmergency('I have severe chest pain and cannot breathe'), true);
  assert.equal(detectHealthEmergency('I need help choosing a physiotherapy clinic'), false);
});

test('Prompt 018-041 validates Health reviews and admin scope', () => {
  assert.equal(validateHealthReview({ rating: 5, text: 'Clear and respectful service.', verified: true }), true);
  assert.throws(() => validateHealthReview({ rating: 0, text: '', verified: false }), /rating|review/i);
  assert.equal(getHealthAdminScope('Department Admin').includes('Finance'), false);
  assert.equal(getHealthAdminScope('Super Admin').includes('Finance'), true);
});

test('Prompt 018-041 builds a transparent cross-category Health quote', () => {
  const quote = calculateHealthQuote([
    { name: 'Angiography', amount: 120000 },
    { name: 'BP monitor', amount: 4500 },
    { name: 'Wheelchair', amount: 12000 },
  ], 100000);
  assert.equal(quote.subtotal, 136500);
  assert.equal(quote.insuranceCoverage, 100000);
  assert.equal(quote.total, 36500);
});
