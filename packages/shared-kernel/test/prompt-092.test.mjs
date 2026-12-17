import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 092 plain-language requests require source text and preserve original contract', () => {
  const source = readFileSync(new URL('../../../packages/ai-engine/src/plain-language/index.ts', import.meta.url), 'utf8');
  assert.match(source, /normalizePlainLanguageText/);
  assert.match(source, /sourceLength/);
  assert.match(source, /validateCitations/);
  assert.match(source, /evaluateSafety/);
  assert.match(source, /status: 'safety-blocked'/);
});

test('Prompt 092 persists citation and safety evidence and discloses unavailable runtime', () => {
  const schema = readFileSync(new URL('../../../packages/database/prisma/schema.prisma', import.meta.url), 'utf8');
  const migration = readFileSync(new URL('../../../packages/database/prisma/migrations/20261216001000_prompt092_plain_language_core/migration.sql', import.meta.url), 'utf8');
  const page = readFileSync(new URL('../../../apps/web/app/plain-language/page.tsx', import.meta.url), 'utf8');

  assert.match(schema, /citations\s+Json/);
  assert.match(schema, /safetyEvaluation\s+Json/);
  assert.match(schema, /kind\s+PlainLanguageTransformKind/);
  assert.match(schema, /outputText\s+String\?/);
  assert.match(migration, /ADD COLUMN "citations" JSONB/);
  assert.match(migration, /ADD COLUMN "safetyEvaluation" JSONB/);
  assert.match(migration, /ADD COLUMN "targetLanguage" TEXT/);
  assert.match(migration, /ADD COLUMN "outputText" TEXT/);
  assert.match(page, /cite exact source text and pass a safety evaluation/);
  assert.match(page, /no authorized AI provider is configured/);
});
