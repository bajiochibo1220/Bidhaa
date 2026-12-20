import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 043 exposes feed search and filter routes', () => {
  const search = readFileSync(new URL('../../../apps/web/app/api/feed/search/route.ts', import.meta.url), 'utf8');
  const filter = readFileSync(new URL('../../../apps/web/app/api/feed/filter/route.ts', import.meta.url), 'utf8');
  assert.match(search, /searchEverything/);
  assert.match(filter, /verified/);
  assert.match(filter, /properties/);
});
