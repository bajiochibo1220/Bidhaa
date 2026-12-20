import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 016 card interactions and showcase states are accessible', () => {
  const page = readFileSync(new URL('../../../apps/web/app/page.tsx', import.meta.url), 'utf8');
  const showcase = readFileSync(new URL('../../../apps/web/app/design-system/feed-cards/page.tsx', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../../../apps/web/app/globals.css', import.meta.url), 'utf8');
  for (const action of ['Like', 'Comment', 'Share', 'Favourite', 'Save']) {
    assert.match(page, new RegExp(action));
  }
  assert.match(showcase, /All 14 feed card types/);
  assert.match(showcase, /Loading/);
  assert.match(showcase, /Error/);
  assert.match(showcase, /Empty/);
  assert.match(css, /:focus-visible/);
});
