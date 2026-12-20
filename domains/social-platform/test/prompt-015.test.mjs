import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 015 distinguishes remaining card types in the feed', () => {
  const css = readFileSync(new URL('../../../apps/web/app/globals.css', import.meta.url), 'utf8');
  for (const type of ['property', 'article', 'scholarship', 'course', 'produce', 'equipment', 'reel', 'live', 'story']) {
    assert.match(css, new RegExp(`data-card-type="${type}"`));
  }
});
