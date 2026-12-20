import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 045 profile routing includes user and business aliases', () => {
  const userAlias = readFileSync(new URL('../../../apps/web/app/u/[username]/page.tsx', import.meta.url), 'utf8');
  const businessAlias = readFileSync(new URL('../../../apps/web/app/business/[category]/[id]/page.tsx', import.meta.url), 'utf8');
  assert.match(userAlias, /\/profile\/\$\{/);
  assert.match(businessAlias, /\/businesses\/\$\{/);
});
