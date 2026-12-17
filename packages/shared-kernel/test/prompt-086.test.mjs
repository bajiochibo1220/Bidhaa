import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 086 defines provider-neutral source-preserving explanation behavior', () => {
  const source = readFileSync(new URL('../../../packages/ai-engine/src/plain-language/index.ts', import.meta.url), 'utf8');
  assert.match(source, /class PlainLanguageService/);
  assert.match(source, /source\.text/);
  assert.match(source, /plain-language\.unauthorized/);
  assert.match(source, /plain-language\.failed/);
  assert.match(source, /human-review-required/);
});

test('Prompt 086 defines explanation records and an accessible provider-unconfigured UI', () => {
  const schema = readFileSync(new URL('../../../packages/database/prisma/schema.prisma', import.meta.url), 'utf8');
  const migration = readFileSync(new URL('../../../packages/database/prisma/migrations/20261216000500_prompt086_plain_language/migration.sql', import.meta.url), 'utf8');
  const page = readFileSync(new URL('../../../apps/web/app/plain-language/page.tsx', import.meta.url), 'utf8');
  const shell = readFileSync(new URL('../../../apps/web/app/AppShell.tsx', import.meta.url), 'utf8');

  assert.match(schema, /model PlainLanguageExplanationRecord/);
  assert.match(schema, /sourceText\s+String\s+@db\.Text/);
  assert.match(migration, /CREATE TABLE "PlainLanguageExplanationRecord"/);
  assert.match(page, /role="status"/);
  assert.match(page, /original source/);
  assert.match(page, /no authorized AI provider is configured/);
  assert.match(shell, /href: '\/plain-language'/);
});
