import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 009 persists save, share, view and ranking identities', () => {
  const schema = readFileSync(new URL('../../../packages/database/prisma/schema.prisma', import.meta.url), 'utf8');
  assert.match(schema, /@@unique\(\[postId, userId, collection\]\)/);
  assert.match(schema, /channel\s+String/);
  assert.match(schema, /durationMs Int\?/);
  assert.match(schema, /score\s+Float/);
});
