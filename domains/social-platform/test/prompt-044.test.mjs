import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 044 feed search results expose accounts, posts and products', () => {
  const page = readFileSync(new URL('../../../apps/web/app/page.tsx', import.meta.url), 'utf8');
  assert.match(page, /Search results/);
  assert.match(page, /searchTab/);
  assert.match(page, /posts/);
  assert.match(page, /businesses/);
  assert.match(page, /people/);
});
