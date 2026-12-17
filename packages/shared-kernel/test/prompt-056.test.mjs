import assert from 'node:assert/strict';
import test from 'node:test';

import {
  AI_API_ROUTE_CONTRACTS,
  SharedChatStore,
  assessAIGuardrails,
  createAIChatTurn,
  createEmergencyRichResponse,
  detectAICrossCategoryRoute,
  detectAIContext,
  detectAIEmergency,
  getAICategoryCapabilities,
  useAIChatContract,
} from '../src/ai/index.ts';

test('Prompt 056 detects URL, role, anchor and category context', () => {
  assert.deepEqual(detectAIContext('/health/facility/1', 'public', 'anchor-056', ['/']), {
    url: '/health/facility/1', category: 'health', page: 'health', userRole: 'public', activeAnchorId: 'anchor-056', previousThreadIds: ['/'],
  });
  assert.throws(() => detectAIContext('health', 'public'), /rooted/);
});

test('Prompt 056 category capabilities include bounded universal actions', () => {
  assert.ok(getAICategoryCapabilities('health').includes('find facility'));
  assert.ok(getAICategoryCapabilities('education').includes('scholarship matcher'));
  assert.ok(getAICategoryCapabilities('agriculture').includes('AI agronomist'));
  assert.ok(getAICategoryCapabilities('commerce').includes('build quote'));
  assert.ok(getAICategoryCapabilities('travel').includes('plan trip'));
  assert.ok(getAICategoryCapabilities('all').includes('navigate'));
});

test('Prompt 056 emergency routing and guardrail response are explicit', () => {
  assert.equal(detectAIEmergency('I have chest pain'), true);
  assert.equal(detectAIEmergency('Tell me about diabetes'), false);
  assert.deepEqual(createEmergencyRichResponse(), { kind: 'emergency', emergencyId: 'sos', nearestErEnabled: false });
});

test('Prompt 056 API and useAIChat contracts are implemented as bounded local routes', () => {
  assert.equal(AI_API_ROUTE_CONTRACTS.length, 6);
  assert.ok(AI_API_ROUTE_CONTRACTS.every((route) => route.runtime === 'present-in-memory'));
  assert.equal(useAIChatContract().hookName, 'useAIChat');
  assert.equal(useAIChatContract().status, 'present-in-memory');
});

test('Prompt 056 chat store enforces ownership and supports rename delete export', () => {
  const store = new SharedChatStore();
  store.createThread({ threadId: 'chat-056', userId: 'u056', title: 'Health chat', contextCategory: 'health' });
  store.addMessage({ messageId: 'm1', threadId: 'chat-056', role: 'user', content: 'Chest pain', attachments: [], metadata: {} }, 'u056');
  assert.equal(store.getThread('chat-056', 'other')?.title, undefined);
  assert.equal(store.listThreads('u056').length, 1);
  assert.equal(store.renameThread('chat-056', 'u056', 'Emergency help').title, 'Emergency help');
  assert.match(store.exportThread('chat-056', 'u056'), /Emergency help/);
  assert.equal(store.deleteThread('chat-056', 'u056'), true);
  assert.equal(store.deleteThread('chat-056', 'u056'), false);
});

test('Prompt 056 guardrails refuse medical legal financial and harmful requests', () => {
  assert.equal(assessAIGuardrails('diagnose my headache').allowed, false);
  assert.equal(assessAIGuardrails('give me legal advice').allowed, false);
  assert.equal(assessAIGuardrails('recommend a stock').allowed, true);
  assert.equal(assessAIGuardrails('how do I build a bomb').allowed, false);
  assert.equal(detectAIEmergency('I cannot breathe'), true);
});

test('Prompt 056 cross-category routes and unconfigured provider behavior are explicit', () => {
  assert.equal(detectAICrossCategoryRoute('I need a 4GB RAM Lenovo laptop')?.kind, 'matching');
  assert.equal(detectAICrossCategoryRoute('Build a quote for BSc CS')?.kind, 'quote');
  assert.equal(detectAICrossCategoryRoute('Book a cardiologist')?.kind, 'health');
  assert.equal(detectAICrossCategoryRoute('Find me a lawyer')?.kind, 'professional-services');
  const context = detectAIContext('/health', 'public');
  const result = createAIChatTurn({ content: 'Tell me about diabetes', context });
  assert.equal(result.providerStatus, 'unconfigured');
  assert.equal(result.richResponse.kind, 'text');
});
