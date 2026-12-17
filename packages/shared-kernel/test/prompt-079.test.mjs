import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 079 directory comparison demo exposes save share and KPI targets', () => {
  const page = readFileSync(new URL('../../../apps/web/app/directory/[category]/page.tsx', import.meta.url), 'utf8');
  assert.match(page, /Save comparison/);
  assert.match(page, /Share comparison/);
  assert.match(page, /Selected for comparison/);
  assert.match(page, /Directory completeness/);
  assert.match(page, /All banks in Kenya search/);
  assert.match(page, /100% target/);
  assert.match(page, /98% target/);
  assert.match(page, /15% target/);
  assert.match(page, /20 categories target/);
  assert.match(page, /not verified against an authoritative source/);
});
