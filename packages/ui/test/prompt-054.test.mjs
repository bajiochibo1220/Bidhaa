import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { ICON_REGISTRY, WORD_NAV_ITEMS } from '../src/icons/index.ts';

test('Prompt 054 one icon per meaning and one meaning per icon', () => {
  assert.equal(new Set(ICON_REGISTRY.map((entry) => entry.key)).size, ICON_REGISTRY.length);
  assert.equal(new Set(ICON_REGISTRY.map((entry) => entry.label)).size, ICON_REGISTRY.length);
});

test('Prompt 054 word navigation contains no icon entries', () => {
  assert.ok(WORD_NAV_ITEMS.length > 40);
  assert.equal(WORD_NAV_ITEMS.includes('Dental'), true);
  assert.equal(WORD_NAV_ITEMS.includes('Graduations'), true);
  assert.equal(ICON_REGISTRY.some((entry) => WORD_NAV_ITEMS.includes(entry.label)), false);
});

test('Prompt 054 showcase includes sizing, colors, phone/desktop and accessibility contracts', () => {
  const page = fs.readFileSync(new URL('../../../apps/web/app/design-system/page.tsx', import.meta.url), 'utf8');
  const css = fs.readFileSync(new URL('../../../apps/web/app/globals.css', import.meta.url), 'utf8');

  assert.match(page, /icon-showcase-section/);
  assert.match(page, /Phone/);
  assert.match(page, /Desktop/);
  assert.match(page, /Words \(no icons\)/);
  assert.match(page, /aria-label="Word-only navigation"/);
  assert.match(css, /min-width:\s*44px/);
  assert.match(css, /min-height:\s*44px/);
  assert.match(css, /icon-social/);
  assert.match(css, /icon-commerce/);
  assert.match(css, /icon-status/);
});

test('Prompt 054 exact size rules and disabled/active states are source declared', () => {
  const css = fs.readFileSync(new URL('../../../apps/web/app/globals.css', import.meta.url), 'utf8');
  assert.match(css, /24px/);
  assert.match(css, /28px/);
  assert.match(css, /20px/);
  assert.match(css, /18px/);
  assert.match(css, /opacity:\s*\.3/);
});
