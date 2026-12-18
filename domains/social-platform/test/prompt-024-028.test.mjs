import assert from 'node:assert/strict';
import test from 'node:test';

import {
  validateBusinessListing,
  getMatchingContentTypes,
  getBusinessPublishOptions,
} from '../src/feed/index.ts';

test('Prompt 024-028 validates business listing fields and allowed actions', () => {
  assert.equal(validateBusinessListing('product', { name: 'Lenovo ThinkPad', price: 45000, currency: 'KES', stock: 10 }), true);
  assert.throws(() => validateBusinessListing('product', { name: '', price: -1 }), /required|price/i);
  assert.throws(() => validateBusinessListing('unknown', {}), /content type/i);
});

test('Prompt 024-028 exposes matching types and explicit publish/boost/pin options', () => {
  assert.deepEqual(getMatchingContentTypes(), ['job', 'scholarship', 'attachment', 'produce', 'equipment']);
  assert.deepEqual(getBusinessPublishOptions(), ['publish-now', 'schedule', 'boost', 'pin', 'cross-post', 'cross-post-story']);
});
