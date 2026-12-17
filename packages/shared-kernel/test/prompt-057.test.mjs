import assert from 'node:assert/strict';
import test from 'node:test';

import {
  AI_EVENTS,
  SharedChatStore,
  createAIChatTurn,
  detectAIContext,
  getAIKpiTargets,
  useAIChatsContract,
  useAIContextContract,
} from '../src/ai/index.ts';

test('Prompt 057 AI hooks are explicit source contracts', () => {
  assert.deepEqual(useAIChatsContract(), { hookName: 'useAIChats', status: 'present-in-memory', events: AI_EVENTS });
  assert.deepEqual(useAIContextContract(), { hookName: 'useAIContext', status: 'present-in-memory', events: AI_EVENTS });
});

test('Prompt 057 emits only declared AI events', () => {
  assert.deepEqual(AI_EVENTS, ['ai.chat.created', 'ai.message.sent', 'ai.emergency.detected']);
});

test('Prompt 057 KPI targets are not fabricated as live measurements', () => {
  assert.deepEqual(getAIKpiTargets(), {
    firstTokenLatencyMs: '<=800ms target',
    emergencyDetection: '>=95% target',
    taskCompletion: '>=60% target',
    crossCategory: '>=30% target',
    guardrailViolations: '0 target',
  });
});

test('Prompt 057 emits chat and emergency events for bounded demo journeys', () => {
  const store = new SharedChatStore();
  store.createThread({ threadId: 'chat-057', userId: 'u057', contextCategory: 'health' });
  store.addMessage({ messageId: 'm057', threadId: 'chat-057', role: 'user', content: 'chest pain', attachments: [], metadata: { event: 'ai.message.sent' } }, 'u057');
  const chestPain = createAIChatTurn({ content: 'chest pain', context: detectAIContext('/health/hospital/1', 'public', 'aga-khan') });
  store.recordAIEvent('chat-057', 'u057', 'ai.emergency.detected');
  assert.deepEqual(store.listAIEvents('u057').map((entry) => entry.event), ['ai.chat.created', 'ai.message.sent', 'ai.emergency.detected']);
  assert.equal(chestPain.event, 'ai.emergency.detected');
  assert.equal(chestPain.richResponse.kind, 'emergency');

  const education = createAIChatTurn({ content: 'find CS programs', context: detectAIContext('/education', 'public') });
  assert.equal(education.richResponse.kind, 'rich');

  const laptop = createAIChatTurn({ content: '4GB RAM Lenovo laptop', context: detectAIContext('/', 'public') });
  assert.equal(laptop.richResponse.kind, 'rich');

  const cardiologist = createAIChatTurn({ content: 'book a cardiologist', context: detectAIContext('/health', 'public') });
  assert.equal(cardiologist.richResponse.kind, 'rich');

  const lawyer = createAIChatTurn({ content: 'find me a lawyer', context: detectAIContext('/', 'public') });
  assert.equal(lawyer.richResponse.kind, 'rich');
});
