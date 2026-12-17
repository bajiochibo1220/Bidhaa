import {
  SharedChatStore,
  assessAIGuardrails,
  createAIChatTurn,
  detectAIContext,
  type AIRichResponse,
  type AIContextSnapshot,
  type SharedChatThread,
  type SharedChatMessage,
} from '../../../../../packages/shared-kernel/src/ai/index';

type RuntimeGlobal = typeof globalThis & {
  bidhaaLinkAIStore?: SharedChatStore;
};

export const aiStore = (() => {
  const runtime = globalThis as RuntimeGlobal;
  runtime.bidhaaLinkAIStore ??= new SharedChatStore();
  return runtime.bidhaaLinkAIStore;
})();

export interface AuthenticatedAIUser {
  readonly userId: string;
  readonly role: 'public' | 'admin' | 'provider';
}

export function authenticateAIRequest(request: Request): AuthenticatedAIUser | null {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  const role = request.headers.get('x-bidhaalink-role')?.trim();
  if (!userId || !role) return null;
  if (role !== 'public' && role !== 'admin' && role !== 'provider') return null;
  return Object.freeze({ userId, role });
}

export function chatJson(value: unknown, status = 200): Response {
  return Response.json(value, { status });
}

export function unauthorizedResponse(): Response {
  return chatJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
}

export function forbiddenResponse(): Response {
  return chatJson({ error: 'The requested chat is not owned by this user', code: 'FORBIDDEN' }, 403);
}

export function contextFromRequest(request: Request, role: AuthenticatedAIUser['role']): AIContextSnapshot {
  const category = request.headers.get('x-bidhaalink-category') ?? undefined;
  const anchor = request.headers.get('x-bidhaalink-anchor') ?? undefined;
  const url = new URL(request.url).pathname === '/api/ai/chat'
    ? (request.headers.get('referer') ? new URL(request.headers.get('referer')!).pathname : '/')
    : new URL(request.url).pathname;
  const detected = detectAIContext(url.startsWith('/') ? url : '/', role, anchor);
  return category ? Object.freeze({ ...detected, category }) : detected;
}

export interface ChatTurnPayload {
  readonly thread: SharedChatThread;
  readonly userMessage: SharedChatMessage;
  readonly assistantMessage: SharedChatMessage;
  readonly richResponse: AIRichResponse;
  readonly event: 'ai.emergency.detected' | 'ai.message.sent';
}

export function processChatTurn(input: {
  readonly request: Request;
  readonly user: AuthenticatedAIUser;
  readonly content: string;
  readonly threadId?: string;
  readonly attachments?: readonly string[];
}): ChatTurnPayload {
  const context = contextFromRequest(input.request, input.user.role);
  const threadId = input.threadId?.trim() || crypto.randomUUID();
  let thread = aiStore.getThread(threadId, input.user.userId);
  if (!thread) {
    thread = aiStore.createThread({
      threadId,
      userId: input.user.userId,
      title: input.content.slice(0, 48).trim() || 'New chat',
      ...(context.category ? { contextCategory: context.category } : {}),
      ...(context.activeAnchorId ? { contextEntityType: 'anchor', contextEntityId: context.activeAnchorId } : {}),
      ...(context.page ? { contextEntity: context.page } : {}),
    });
  }

  const userMessage = aiStore.addMessage({
    messageId: crypto.randomUUID(),
    threadId,
    role: 'user',
    content: input.content,
    attachments: Object.freeze([...(input.attachments ?? [])]),
    metadata: Object.freeze({ context }),
  }, input.user.userId);

  const guardrailResult = assessAIGuardrails(input.content);
  const turn = createAIChatTurn({ content: input.content, context });
  const assistantMessage = aiStore.addMessage({
    messageId: crypto.randomUUID(),
    threadId,
    role: 'assistant',
    content: turn.richResponse.kind === 'text' ? turn.richResponse.text : JSON.stringify(turn.richResponse),
    attachments: [],
    metadata: Object.freeze({
      guardrail: guardrailResult,
      providerStatus: turn.providerStatus,
      richResponse: turn.richResponse,
    }),
  }, input.user.userId);
  if (turn.event === 'ai.emergency.detected') {
    aiStore.recordAIEvent(threadId, input.user.userId, 'ai.emergency.detected');
  }

  return Object.freeze({
    thread,
    userMessage,
    assistantMessage,
    richResponse: turn.richResponse,
    event: turn.event,
  });
}
