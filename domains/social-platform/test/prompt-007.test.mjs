import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 007 persists feed ranking and post view contracts', () => {
  const schema = readFileSync(new URL('../../../packages/database/prisma/schema.prisma', import.meta.url), 'utf8');
  const migration = readFileSync(new URL('../../../packages/database/prisma/migrations/20261220000700_social_feed_view_tracking/migration.sql', import.meta.url), 'utf8');
  const route = readFileSync(new URL('../../../apps/web/app/api/feed/posts/[id]/view/route.ts', import.meta.url), 'utf8');

  assert.match(schema, /model FeedRanking \{/);
  assert.match(schema, /model SocialFeedPostView \{/);
  assert.match(migration, /CREATE TABLE "SocialFeedPostView"/);
  assert.match(route, /resolveFeedActor/);
  assert.match(route, /socialFeedPostView\.upsert/);
  assert.match(route, /feed\.post\.viewed/);
});
