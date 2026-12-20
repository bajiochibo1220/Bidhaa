import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(fileURLToPath(new URL('../../../', import.meta.url)));
const read = (file) => readFileSync(path.join(root, file), 'utf8');

test('public feed does not display demo posts when production content is absent', () => {
  const feedRoute = read('apps/web/app/api/feed/route.ts');
  assert.match(feedRoute, /where:\s*\{\s*\.\.\.where,\s*isDemo:\s*false\s*\}/);
  assert.doesNotMatch(feedRoute, /where:\s*\{\s*\.\.\.where,\s*isDemo:\s*true\s*\}/);
});

test('mobile feed keeps a full-height interactive post stream', () => {
  const styles = read('apps/web/app/globals.css');
  const mobileFeedStyles = styles.slice(styles.lastIndexOf('@media (max-width: 1023px)'));
  assert.match(mobileFeedStyles, /\.feed-layout\s*\{[^}]*display:\s*flex[^}]*align-items:\s*stretch/s);
  assert.match(mobileFeedStyles, /\.feed-main-column\s*\{[^}]*display:\s*flex/s);
});

test('guest icon-only account links have accessible names', () => {
  const shell = read('apps/web/app/AppShell.tsx');
  assert.match(shell, /href="\/login"\s+aria-label="Login"/);
  assert.match(shell, /href="\/register"\s+className="register-link"\s+aria-label="Register"/);
});
