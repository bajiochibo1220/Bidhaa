import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 017 lays out every card with distinct commerce and social zones', () => {
  const page = readFileSync(new URL('../../../apps/web/app/page.tsx', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../../../apps/web/app/globals.css', import.meta.url), 'utf8');
  assert.match(page, /feed-commerce-actions/);
  assert.match(page, /feed-card-actions/);
  assert.match(page, /feed-stream/);
  assert.match(css, /scroll-snap-type: y mandatory/);
  assert.match(css, /@media \(max-width: 767px\)/);
  assert.match(css, /feed-card-actions/);
});
