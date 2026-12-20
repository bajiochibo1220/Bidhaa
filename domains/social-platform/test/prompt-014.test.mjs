import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 014 uses SVG feed icons without emoji or text symbols', () => {
  const page = readFileSync(new URL('../../../apps/web/app/page.tsx', import.meta.url), 'utf8');
  const icons = readFileSync(new URL('../../../apps/web/app/FeedIcon.tsx', import.meta.url), 'utf8');
  assert.match(icons, /<svg/);
  assert.match(page, /<FeedIcon/);
  assert.doesNotMatch(page, /[\u{1F300}-\u{1FAFF}]/u);
});
