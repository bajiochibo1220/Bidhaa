import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { SharedChatStore, UnconfiguredAIProviderAdapter } from '../../shared-kernel/src/ai/index.ts';

test('Prompt 055 chat thread exact context fields and owner isolation', () => {
  const chat = new SharedChatStore();
  const thread = chat.createThread({
    threadId: 'chat-055', userId: 'user-055', title: 'Aga Khan context',
    contextCategory: 'health', contextEntityType: 'facility', contextEntityId: 'aga-khan',
  }, '2026-12-15T00:00:00.000Z');

  assert.equal(thread.title, 'Aga Khan context');
  assert.equal(thread.contextCategory, 'health');
  assert.equal(thread.contextEntityType, 'facility');
  assert.equal(thread.contextEntityId, 'aga-khan');
  assert.equal(chat.getThread('chat-055', 'other-user'), undefined);
});

test('Prompt 055 provider remains unconfigured and role guardrails stay explicit', async () => {
  const chat = new SharedChatStore();
  assert.equal(chat.assessGuardrails('give diagnosis and prescribe')[0]?.includes('qualified professional'), true);
  const provider = new UnconfiguredAIProviderAdapter();
  assert.deepEqual(await provider.respond(), { status: 'unconfigured', message: 'Live AI provider is not configured' });
});

test('Prompt 055 Prisma Chat and ChatMessage source contracts exist', () => {
  const schema = fs.readFileSync(new URL('../../database/prisma/schema.prisma', import.meta.url), 'utf8');
  assert.match(schema, /model Chat \{/);
  assert.match(schema, /contextCategory/);
  assert.match(schema, /contextEntityType/);
  assert.match(schema, /contextEntityId/);
  assert.match(schema, /model ChatMessage \{/);
  assert.match(schema, /attachments\s+Json/);
  assert.match(schema, /metadata\s+Json/);
});
