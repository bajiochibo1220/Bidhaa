import assert from 'node:assert/strict';
import test from 'node:test';

import { validateCartItem, validateCommerceEvent } from '../src/feed/index.ts';

test('Prompt 033-037 validates cart items and quantities', () => {
  assert.equal(validateCartItem({ itemId: 'lenovo-1', quantity: 1, price: 45000 }), true);
  assert.throws(() => validateCartItem({ itemId: '', quantity: 0, price: 0 }), /item|quantity/i);
});

test('Prompt 033-037 validates source-bounded commerce events', () => {
  assert.equal(validateCommerceEvent('feed.cart.item.added'), true);
  assert.throws(() => validateCommerceEvent('payment.completed'), /commerce event/i);
});
