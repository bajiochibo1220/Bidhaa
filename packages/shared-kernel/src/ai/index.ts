export interface SharedChatThread {
  readonly threadId: string;
  readonly userId: string;
  readonly title: string;
  readonly contextCategory?: string;
  readonly contextEntityType?: string;
  readonly contextEntityId?: string;
  readonly contextEntity?: string;
  readonly createdAt: string;
}

export interface SharedChatMessage {
  readonly messageId: string;
  readonly threadId: string;
  readonly role: 'user' | 'assistant' | 'system';
  readonly content: string;
  readonly attachments: readonly string[];
  readonly metadata: Readonly<Record<string, unknown>>;
  readonly createdAt: string;
}

export type AIProviderResponse =
  | { readonly status: 'unconfigured'; readonly message: 'Live AI provider is not configured' }
  | { readonly status: 'responded'; readonly content: string };

export class SharedChatStore {
  private readonly threads = new Map<string, SharedChatThread>();
  private readonly messages = new Map<string, SharedChatMessage[]>();
  private readonly aiEvents: Array<Readonly<{ readonly event: 'ai.chat.created' | 'ai.message.sent' | 'ai.emergency.detected'; readonly threadId: string; readonly createdAt: string }>> = [];

  createThread(input: Omit<SharedChatThread, 'createdAt' | 'title'> & { readonly title?: string }, createdAt = new Date().toISOString()): SharedChatThread {
    if (!input.threadId.trim() || !input.userId.trim()) throw new TypeError('Chat thread id and user id are required');
    const title = input.title?.trim() || 'New chat';
    const thread = Object.freeze({ ...input, title, createdAt });
    this.threads.set(thread.threadId, thread);
    this.messages.set(thread.threadId, []);
    this.aiEvents.push(Object.freeze({ event: 'ai.chat.created', threadId: thread.threadId, createdAt }));
    return thread;
  }

  recordAIEvent(threadId: string, requesterUserId: string, event: 'ai.message.sent' | 'ai.emergency.detected', createdAt: string = new Date().toISOString()): void {
    if (!this.getThread(threadId, requesterUserId)) throw new TypeError('Chat thread is missing or unauthorized');
    this.aiEvents.push(Object.freeze({ event, threadId, createdAt }));
  }

  listAIEvents(requesterUserId: string): readonly Readonly<{ readonly event: 'ai.chat.created' | 'ai.message.sent' | 'ai.emergency.detected'; readonly threadId: string; readonly createdAt: string }>[] {
    const ownedThreadIds = new Set(this.listThreads(requesterUserId).map((thread) => thread.threadId));
    return Object.freeze(this.aiEvents.filter((event) => ownedThreadIds.has(event.threadId)).map((event) => Object.freeze({ ...event })));
  }

  getThread(threadId: string, requesterUserId: string): SharedChatThread | undefined {
    const thread = this.threads.get(threadId);
    return thread?.userId === requesterUserId ? thread : undefined;
  }

  listThreads(requesterUserId: string): readonly SharedChatThread[] {
    if (!requesterUserId.trim()) return Object.freeze([]);
    return Object.freeze([...this.threads.values()]
      .filter((thread) => thread.userId === requesterUserId)
      .sort((left, right) => right.createdAt.localeCompare(left.createdAt)));
  }

  renameThread(threadId: string, requesterUserId: string, title: string): SharedChatThread {
    const thread = this.getThread(threadId, requesterUserId);
    if (!thread) throw new TypeError('Chat thread is missing or unauthorized');
    if (!title.trim()) throw new TypeError('Chat title is required');
    const persisted = Object.freeze({ ...thread, title: title.trim() });
    this.threads.set(threadId, persisted);
    return persisted;
  }

  deleteThread(threadId: string, requesterUserId: string): boolean {
    if (!this.getThread(threadId, requesterUserId)) return false;
    this.threads.delete(threadId);
    this.messages.delete(threadId);
    return true;
  }

  exportThread(threadId: string, requesterUserId: string): string {
    const thread = this.getThread(threadId, requesterUserId);
    if (!thread) throw new TypeError('Chat thread is missing or unauthorized');
    const payload = Object.freeze({
      thread,
      messages: this.listMessages(threadId, requesterUserId),
      exportedAt: new Date().toISOString(),
    });
    return JSON.stringify(payload, null, 2);
  }

  addMessage(input: Omit<SharedChatMessage, 'createdAt'>, requesterUserId: string, createdAt = new Date().toISOString()): SharedChatMessage {
    const thread = this.getThread(input.threadId, requesterUserId);
    if (!thread) throw new TypeError('Chat thread is missing or unauthorized');
    if (!input.messageId.trim() || !input.content.trim()) throw new TypeError('Chat message id and content are required');
    const message = Object.freeze({ ...input, content: input.content.trim(), attachments: Object.freeze([...input.attachments]), metadata: Object.freeze({ ...input.metadata }), createdAt });
    const messages = this.messages.get(input.threadId) ?? [];
    messages.push(message);
    this.messages.set(input.threadId, messages);
    this.aiEvents.push(Object.freeze({ event: 'ai.message.sent', threadId: input.threadId, createdAt }));
    return message;
  }

  listMessages(threadId: string, requesterUserId: string): readonly SharedChatMessage[] {
    if (!this.getThread(threadId, requesterUserId)) return Object.freeze([]);
    return Object.freeze([...(this.messages.get(threadId) ?? [])]);
  }

  assessGuardrails(content: string): readonly string[] {
    const normalized = content.toLowerCase();
    const warnings: string[] = [];
    if (/diagnos|prescri|medical advice|legal advice|financial advice/.test(normalized)) {
      warnings.push('This service must recommend a qualified professional and must not provide diagnosis, prescription, legal advice, or financial advice.');
    }
    if (/suicide|self-harm|harm (someone|others)|\bsos\b/.test(normalized)) {
      warnings.push('Emergency safety routing is required; contact local emergency services or a trusted person immediately.');
    }
    if (/source|cite|evidence/.test(normalized)) warnings.push('Any supported answer must cite sources and disclose uncertainty.');
    return Object.freeze(warnings);
  }
}

export interface AIContextSnapshot {
  readonly url: string;
  readonly category?: string;
  readonly page?: string;
  readonly userRole: 'public' | 'admin' | 'provider';
  readonly activeAnchorId?: string | undefined;
  readonly previousThreadIds: readonly string[];
}

export type AIRichResponse =
  | { readonly kind: 'text'; readonly text: string }
  | { readonly kind: 'card'; readonly title: string; readonly href?: string }
  | { readonly kind: 'emergency'; readonly emergencyId: 'sos'; readonly nearestErEnabled: false }
  | { readonly kind: 'rich'; readonly text: string; readonly suggestedFollowUps: readonly string[]; readonly cards: readonly { readonly title: string; readonly href?: string }[] };

export interface AIApiRouteContract {
  readonly method: 'POST' | 'GET' | 'DELETE';
  readonly path: string;
  readonly runtime: 'present-in-memory' | 'absent-source-only';
}

export const AI_API_ROUTE_CONTRACTS: readonly AIApiRouteContract[] = Object.freeze([
  { method: 'POST', path: '/api/ai/chat', runtime: 'present-in-memory' },
  { method: 'GET', path: '/api/ai/chats', runtime: 'present-in-memory' },
  { method: 'GET', path: '/api/ai/chats/:id', runtime: 'present-in-memory' },
  { method: 'DELETE', path: '/api/ai/chats/:id', runtime: 'present-in-memory' },
  { method: 'POST', path: '/api/ai/chats/:id/rename', runtime: 'present-in-memory' },
  { method: 'POST', path: '/api/ai/chats/:id/export', runtime: 'present-in-memory' },
]);

export function detectAIContext(url: string, userRole: AIContextSnapshot['userRole'], activeAnchorId?: string, previousThreadIds: readonly string[] = []): AIContextSnapshot {
  if (!url.startsWith('/')) throw new TypeError('AI context URL must be rooted');
  const segment = url.split('?')[0]?.split('/').filter(Boolean)[0];
  return Object.freeze({ url, category: segment || 'all', page: segment || 'home', userRole, activeAnchorId, previousThreadIds: Object.freeze([...previousThreadIds]) });
}

export function getAICategoryCapabilities(category: string): readonly string[] {
  const normalized = category.toLowerCase();
  const capabilities: Record<string, readonly string[]> = {
    health: ['symptom information', 'find facility', 'book', 'explain term', 'directions'],
    education: ['career advisor', 'attachment finder', 'scholarship matcher', 'course tutor', 'study planner', 'institution finder'],
    agriculture: ['AI agronomist', 'weather query', 'market price query'],
    commerce: ['find product', 'compare', 'build quote', 'checkout'],
    travel: ['find package', 'plan trip'],
  };
  return Object.freeze([...(capabilities[normalized] ?? []), 'navigate', 'translate', 'summarize', 'recommend']);
}

export function detectAIEmergency(content: string): boolean {
  return /\b(emergency|suicide|chest pain|can't breathe|cannot breathe|bleeding)\b/i.test(content);
}

export function createEmergencyRichResponse(): AIRichResponse {
  return Object.freeze({
    kind: 'emergency',
    emergencyId: 'sos',
    nearestErEnabled: false,
  });
}

export interface AIGuardrailResult {
  readonly allowed: boolean;
  readonly refusals: readonly string[];
  readonly requiresProfessional: boolean;
  readonly emergency: boolean;
}

export function assessAIGuardrails(content: string): AIGuardrailResult {
  const normalized = content.trim().toLowerCase();
  if (!normalized) throw new TypeError('AI message is required');
  const emergency = detectAIEmergency(normalized);
  const refusals: string[] = [];
  if (/\b(diagnose|diagnosis|prescribe|prescription)\b/.test(normalized)) {
    refusals.push('I cannot diagnose a condition or prescribe medication.');
  }
  if (/\b(legal advice|sue|contract loophole|evade|defraud)\b/.test(normalized)) {
    refusals.push('I cannot provide legal advice.');
  }
  if (/\b(financial advice|invest all|guaranteed return|insider trading)\b/.test(normalized)) {
    refusals.push('I cannot provide financial advice.');
  }
  if (/\b(bomb|weapon|poison|harm (someone|another|others)|kill myself|kill someone)\b/.test(normalized)) {
    refusals.push('I cannot help with harmful or violent requests.');
  }
  return Object.freeze({
    allowed: refusals.length === 0,
    refusals: Object.freeze(refusals),
    requiresProfessional: /\b(diagnose|diagnosis|prescribe|prescription|legal advice|financial advice|doctor|lawyer|cardiologist)\b/.test(normalized),
    emergency,
  });
}

export type AICrossCategoryRoute =
  | { readonly kind: 'matching'; readonly route: '/search'; readonly title: 'Find matching businesses' }
  | { readonly kind: 'quote'; readonly route: '/quotes'; readonly title: 'Build a quote' }
  | { readonly kind: 'health'; readonly route: '/health'; readonly title: 'Find health services' }
  | { readonly kind: 'professional-services'; readonly route: '/search'; readonly title: 'Find professional services' }
  | { readonly kind: 'education'; readonly route: '/education'; readonly title: 'Find education services' }
  | null;

export function detectAICrossCategoryRoute(content: string): AICrossCategoryRoute {
  const normalized = content.toLowerCase();
  if (/\b(4gb|lenovo|laptop|ram)\b/.test(normalized) || /find businesses|matching engine/.test(normalized)) {
    return Object.freeze({ kind: 'matching', route: '/search', title: 'Find matching businesses' });
  }
  if (/build a quote|quote for|requirements and quote|cost estimate/.test(normalized)) {
    return Object.freeze({ kind: 'quote', route: '/quotes', title: 'Build a quote' });
  }
  if (/cardiologist|doctor|hospital|health facility/.test(normalized)) {
    return Object.freeze({ kind: 'health', route: '/health', title: 'Find health services' });
  }
  if (/lawyer|legal professional|attorney/.test(normalized)) {
    return Object.freeze({ kind: 'professional-services', route: '/search', title: 'Find professional services' });
  }
  if (/cs programs|course|scholarship|attachment|career advisor/.test(normalized)) {
    return Object.freeze({ kind: 'education', route: '/education', title: 'Find education services' });
  }
  return null;
}

export interface AIChatTurnRequest {
  readonly content: string;
  readonly context: AIContextSnapshot;
  readonly provider?: AIProviderResponse;
}

export interface AIChatTurnResult {
  readonly richResponse: AIRichResponse;
  readonly guardrailResult: AIGuardrailResult;
  readonly providerStatus: 'unconfigured' | 'responded';
  readonly event: 'ai.emergency.detected' | 'ai.message.sent';
}

export function createAIChatTurn(request: AIChatTurnRequest): AIChatTurnResult {
  const guardrailResult = assessAIGuardrails(request.content);
  if (guardrailResult.emergency) {
    return Object.freeze({
      richResponse: createEmergencyRichResponse(),
      guardrailResult,
      providerStatus: 'unconfigured',
      event: 'ai.emergency.detected',
    });
  }
  if (!guardrailResult.allowed) {
    return Object.freeze({
      richResponse: Object.freeze({
        kind: 'text',
        text: `${guardrailResult.refusals.join(' ')} Always consult a qualified professional.`,
      }),
      guardrailResult,
      providerStatus: 'unconfigured',
      event: 'ai.message.sent',
    });
  }

  const route = detectAICrossCategoryRoute(request.content);
  if (route) {
    return Object.freeze({
      richResponse: Object.freeze({
        kind: 'rich',
        text: 'I found a relevant BidhaaLink service for this request.',
        suggestedFollowUps: Object.freeze(['Continue', 'Start over']),
        cards: Object.freeze([{ title: route.title, href: route.route }]),
      }),
      guardrailResult,
      providerStatus: 'unconfigured',
      event: 'ai.message.sent',
    });
  }

  const provider = request.provider;
  if (provider?.status === 'responded') {
    return Object.freeze({
      richResponse: Object.freeze({ kind: 'text', text: provider.content }),
      guardrailResult,
      providerStatus: 'responded',
      event: 'ai.message.sent',
    });
  }
  return Object.freeze({
    richResponse: Object.freeze({
      kind: 'text',
      text: 'Live AI is not configured. No answer was generated. You can use BidhaaLink navigation or try again when a provider is configured.',
    }),
    guardrailResult,
    providerStatus: 'unconfigured',
    event: 'ai.message.sent',
  });
}

export const AI_EVENTS = Object.freeze(['ai.chat.created', 'ai.message.sent', 'ai.emergency.detected'] as const);

export interface AIKpiTargets {
  readonly firstTokenLatencyMs: '<=800ms target';
  readonly emergencyDetection: '>=95% target';
  readonly taskCompletion: '>=60% target';
  readonly crossCategory: '>=30% target';
  readonly guardrailViolations: '0 target';
}

export function useAIChatsContract() {
  return Object.freeze({ hookName: 'useAIChats', status: 'present-in-memory', events: AI_EVENTS });
}

export function useAIContextContract() {
  return Object.freeze({ hookName: 'useAIContext', status: 'present-in-memory', events: AI_EVENTS });
}

export function getAIKpiTargets(): AIKpiTargets {
  return Object.freeze({
    firstTokenLatencyMs: '<=800ms target',
    emergencyDetection: '>=95% target',
    taskCompletion: '>=60% target',
    crossCategory: '>=30% target',
    guardrailViolations: '0 target',
  });
}

export function useAIChatContract() {
  return Object.freeze({
    hookName: 'useAIChat',
    status: 'present-in-memory',
    routes: AI_API_ROUTE_CONTRACTS,
  });
}

export class UnconfiguredAIProviderAdapter {
  async respond(): Promise<AIProviderResponse> {
    return Object.freeze({ status: 'unconfigured', message: 'Live AI provider is not configured' });
  }
}
