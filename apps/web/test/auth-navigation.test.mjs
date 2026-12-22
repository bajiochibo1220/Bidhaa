import assert from 'node:assert/strict';
import test from 'node:test';
import { safeNextPath } from '../app/auth-navigation.ts';

test('keeps a same-origin continuation path and its query', () => {
  assert.equal(safeNextPath('/business/register?step=review#details', 'https://bidhaalink.test'), '/business/register?step=review#details');
});

test('rejects external and malformed continuation destinations', () => {
  const origin = 'https://bidhaalink.test';
  assert.equal(safeNextPath('//outside.test/path', origin), '/');
  assert.equal(safeNextPath('/\\outside.test/path', origin), '/');
  assert.equal(safeNextPath('https://outside.test/path', origin), '/');
  assert.equal(safeNextPath(null, origin), '/');
  assert.equal(safeNextPath('//outside.test/path', origin, '/dashboard'), '/dashboard');
});
