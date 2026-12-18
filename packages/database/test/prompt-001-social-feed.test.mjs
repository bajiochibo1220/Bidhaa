import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 001 Social Feed Prisma model and migration are present', () => {
  const schema = readFileSync(new URL('../prisma/schema.prisma', import.meta.url), 'utf8');
  const migration = readFileSync(
    new URL('../prisma/migrations/20261217000100_prompt001_social_feed/migration.sql', import.meta.url),
    'utf8',
  );

  assert.match(schema, /model SocialFeedPost/);
  assert.match(schema, /enum SocialPostStatus/);
  assert.match(migration, /CREATE TABLE "SocialFeedPost"/);
  assert.match(migration, /"body" TEXT NOT NULL/);
});
