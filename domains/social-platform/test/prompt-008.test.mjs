import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 008 persists complete feed post engagement records', () => {
  const schema = readFileSync(new URL('../../../packages/database/prisma/schema.prisma', import.meta.url), 'utf8');
  for (const model of ['Post', 'PostEngagement', 'PostComment', 'PostSave', 'PostShare', 'PostView', 'FeedRanking']) {
    assert.match(schema, new RegExp(`model ${model} \\{`));
  }
  assert.match(schema, /authorBusinessId/);
  assert.match(schema, /publishedAt/);
  assert.match(schema, /rankings/);
});
