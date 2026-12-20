import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 013 card anatomy exposes common feed card sections', () => {
  const page = readFileSync(new URL('../../../apps/web/app/page.tsx', import.meta.url), 'utf8');
  assert.match(page, /data-card-type=\{post\.cardType/);
  assert.match(page, /feed-card-author/);
  assert.match(page, /feed-commerce-actions/);
  assert.match(page, /feed-post-info/);
  assert.match(page, /feed-card-actions/);
});
