import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 010 exposes feed service routes and view tracking', () => {
  const feed = readFileSync(new URL('../../../apps/web/app/api/feed/route.ts', import.meta.url), 'utf8');
  const view = readFileSync(new URL('../../../apps/web/app/api/feed/posts/[id]/view/route.ts', import.meta.url), 'utf8');
  const posts = readFileSync(new URL('../../../apps/web/app/api/feed/posts/route.ts', import.meta.url), 'utf8');

  assert.match(feed, /export async function GET/);
  assert.match(posts, /export async function POST/);
  assert.match(view, /feed\.post\.viewed/);
  assert.match(view, /socialFeedPostView\.upsert/);
});
