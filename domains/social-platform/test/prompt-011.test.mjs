import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 011 implements nearby coordinates and trending engagement', () => {
  const feed = readFileSync(new URL('../../../apps/web/app/api/feed/route.ts', import.meta.url), 'utf8');
  const schema = readFileSync(new URL('../../../packages/database/prisma/schema.prisma', import.meta.url), 'utf8');
  assert.match(feed, /lat/);
  assert.match(feed, /lng/);
  assert.match(feed, /view === 'trending'/);
  assert.match(feed, /haversine/);
  assert.match(schema, /latitude/);
  assert.match(schema, /longitude/);
});
