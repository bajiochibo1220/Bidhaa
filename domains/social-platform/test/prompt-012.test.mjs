import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 012 keeps mixed content, snap scroll and compact controls', () => {
  const page = readFileSync(new URL('../../../apps/web/app/page.tsx', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../../../apps/web/app/globals.css', import.meta.url), 'utf8');
  assert.match(page, /feed-stream/);
  assert.match(page, /For you/);
  assert.match(page, /Following/);
  assert.match(page, /Nearby/);
  assert.match(page, /Trending/);
  assert.match(css, /scroll-snap-type: y mandatory/);
  assert.match(css, /@media \(max-width: 767px\)/);
  assert.match(css, /repeat\(3, minmax\(0, 1fr\)\)/);
});
