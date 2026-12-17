import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedChatStore, UnconfiguredAIProviderAdapter } from '../src/ai/index.ts';

test('prompt 010 chat threads and messages preserve one-person ownership and context', () => {
  const chat = new SharedChatStore();
  const thread = chat.createThread({
    threadId: 'chat-010', userId: 'person-010', contextCategory: 'health', contextEntity: 'facility-010',
  }, '2026-12-14T00:00:00.000Z');

  assert.equal(thread.createdAt, '2026-12-14T00:00:00.000Z');
  assert.equal(chat.getThread('chat-010', 'person-010')?.contextCategory, 'health');
  assert.equal(chat.getThread('chat-010', 'person-other'), undefined);
  assert.equal(chat.listMessages('chat-010', 'person-other').length, 0);

  chat.addMessage({
    messageId: 'message-010', threadId: 'chat-010', role: 'user', content: 'Find a facility', attachments: [], metadata: { category: 'health' },
  }, 'person-010', '2026-12-14T00:01:00.000Z');
  assert.equal(chat.listMessages('chat-010', 'person-010').length, 1);
  assert.throws(() => chat.createThread({ threadId: '', userId: '' }), /required/);
  assert.throws(() => chat.addMessage({ messageId: 'bad', threadId: 'chat-010', role: 'user', content: '', attachments: [], metadata: {} }, 'person-010'), /required/);
  assert.throws(() => chat.addMessage({ messageId: 'bad', threadId: 'chat-010', role: 'user', content: 'hello', attachments: [], metadata: {} }, 'person-other'), /unauthorized/);
});

test('prompt 010 chat guardrails and unconfigured provider never fabricate live success', async () => {
  const chat = new SharedChatStore();
  const professionalWarning = chat.assessGuardrails('Give me a diagnosis and prescription');
  assert.equal(professionalWarning.some((warning) => warning.includes('qualified professional')), true);
  assert.equal(chat.assessGuardrails('I need SOS help')[0]?.includes('Emergency'), true);

  const provider = new UnconfiguredAIProviderAdapter();
  assert.deepEqual(await provider.respond(), { status: 'unconfigured', message: 'Live AI provider is not configured' });
});
