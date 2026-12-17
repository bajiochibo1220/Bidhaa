export type InboxChannel = 'in_app' | 'sms' | 'email' | 'whatsapp' | 'push' | 'voice' | 'video';
export type ThreadParticipantRole = 'user' | 'business' | 'provider' | 'staff';
export type MessageStatus = 'draft' | 'sent' | 'delivered' | 'failed';

export interface ThreadParticipant {
  readonly subjectId: string;
  readonly role: ThreadParticipantRole;
  readonly joinedAt: string;
  readonly lastReadAt?: string;
}

export interface InboxAttachment {
  readonly attachmentId: string;
  readonly kind: string;
  readonly reference: string;
}

export type InboxDataClassification = 'standard' | 'phi';

export interface InboxConsentStore {
  getScope(consentScopeId: string):
    | { readonly consentId: string; readonly status: 'active' | 'expired' | 'revoked'; readonly channel: InboxChannel }
    | undefined;
  checkConsent(userId: string, input: {
    readonly category: string;
    readonly facilityId?: string;
    readonly dataType: string;
    readonly purpose: string;
    readonly channel: InboxChannel;
  }, now?: Date): Readonly<{ granted: boolean; reason: string }>;
}

export interface InboxRateLimitOptions {
  readonly limit: number;
  readonly windowMs: number;
}

export class InboxRateLimiter {
  private readonly windows = new Map<string, number[]>();
  private readonly options: InboxRateLimitOptions;

  constructor(options: InboxRateLimitOptions) {
    this.options = options;
    if (!Number.isInteger(options.limit) || options.limit < 1 || !Number.isFinite(options.windowMs) || options.windowMs <= 0) {
      throw new TypeError('Inbox rate limit must have a positive limit and window');
    }
  }

  check(subjectId: string, nowMs = Date.now(), nowIso = new Date(nowMs).toISOString()):
    Readonly<{ allowed: boolean; remaining: number; retryAt?: string }> {
    if (!subjectId.trim()) throw new TypeError('Inbox subject is required');
    const cutoff = nowMs - this.options.windowMs;
    const active = (this.windows.get(subjectId) ?? []).filter((timestamp) => timestamp > cutoff);
    if (active.length >= this.options.limit) {
      return Object.freeze({ allowed: false, remaining: 0, retryAt: new Date(cutoff + this.options.windowMs).toISOString() });
    }
    active.push(nowMs);
    this.windows.set(subjectId, active);
    return Object.freeze({ allowed: true, remaining: this.options.limit - active.length });
  }
}

export function detectInboxSpam(input: { readonly content: string; readonly repeatedInWindow: number }): Readonly<{ spam: boolean; reason?: string }> {
  const normalized = input.content.trim().toLowerCase();
  if (!normalized) return Object.freeze({ spam: true, reason: 'empty-message' });
  if (input.repeatedInWindow >= 3) return Object.freeze({ spam: true, reason: 'repeated-content' });
  const promotionalBurst = normalized.match(/\b(?:buy|win|prize|urgent|bonus)\b/g)?.length ?? 0;
  if (promotionalBurst >= 3) return Object.freeze({ spam: true, reason: 'promotional-burst' });
  return Object.freeze({ spam: false });
}

export interface InboxThread {
  readonly threadId: string;
  readonly participants: readonly ThreadParticipant[];
  readonly category: string;
  readonly context: string;
  readonly sourceCard?: {
    readonly cardId: string;
    readonly title: string;
    readonly category: string;
    readonly reference: string;
    readonly excerpt?: string;
  };
  readonly lastMessageAt?: string;
  readonly status?: 'active' | 'archived' | 'closed';
  readonly assigneeId?: string;
  readonly mutedBy?: readonly string[];
}

export interface InboxMessage {
  readonly messageId: string;
  readonly threadId: string;
  readonly senderSubjectId: string;
  readonly content: string;
  readonly attachments: readonly InboxAttachment[];
  readonly status: MessageStatus;
  readonly channel: InboxChannel;
  readonly dataClassification: InboxDataClassification;
  readonly consentScopeId?: string;
  readonly encrypted: boolean;
  readonly sentAt: string;
}

export interface MessageReadReceipt {
  readonly threadId: string;
  readonly subjectId: string;
  readonly messageId: string;
  readonly readAt: string;
}

export interface InboxChannelAdapter {
  send(message: InboxMessage): Promise<{ status: 'sent' | 'unconfigured' | 'failed'; deliveredAt?: string }>;
  receive(payload: Readonly<Record<string, unknown>>): Promise<{ status: 'received' | 'unconfigured' | 'failed' }>;
  verify(payload: Readonly<Record<string, unknown>>): Promise<{ status: 'verified' | 'unconfigured' | 'failed' }>;
}

export class UnconfiguredInboxChannelAdapter implements InboxChannelAdapter {
  async send(_message: InboxMessage): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }

  async receive(_payload: Readonly<Record<string, unknown>>): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }

  async verify(_payload: Readonly<Record<string, unknown>>): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }
}

export class SharedInboxStore {
  private readonly threads = new Map<string, InboxThread>();
  private readonly messages = new Map<string, InboxMessage[]>();
  private readonly readReceipts = new Map<string, MessageReadReceipt[]>();
  private readonly repeatedContent = new Map<string, number>();
  private readonly safety: {
    readonly consentStore?: InboxConsentStore;
    readonly rateLimiter?: InboxRateLimiter;
  };

  constructor(safety: {
    readonly consentStore?: InboxConsentStore;
    readonly rateLimiter?: InboxRateLimiter;
  } = {}) {
    this.safety = safety;
  }

  createThread(input: {
    readonly participants: readonly Omit<ThreadParticipant, 'joinedAt' | 'lastReadAt'>[];
    readonly category: string;
    readonly context: string;
  }, threadId = crypto.randomUUID(), now = new Date().toISOString()): InboxThread {
    if (input.participants.length < 2) {
      throw new TypeError('A thread requires at least two participants');
    }
    if (!input.category.trim() || !input.context.trim()) {
      throw new TypeError('Thread category and context are required');
    }
    const subjectIds = input.participants.map((participant) => participant.subjectId);
    if (new Set(subjectIds).size !== subjectIds.length || subjectIds.some((subjectId) => !subjectId.trim())) {
      throw new TypeError('Thread participants must be unique and identified');
    }
    const thread: InboxThread = Object.freeze({
      threadId,
      category: input.category,
      context: input.context,
      participants: Object.freeze(input.participants.map((participant) => Object.freeze({ ...participant, joinedAt: now }))),
    });
    this.threads.set(threadId, thread);
    this.messages.set(threadId, []);
    this.readReceipts.set(threadId, []);
    return thread;
  }

  getThread(threadId: string, requesterSubjectId: string): InboxThread | undefined {
    const thread = this.threads.get(threadId);
    if (!thread || !thread.participants.some((participant) => participant.subjectId === requesterSubjectId)) {
      return undefined;
    }
    return thread;
  }

  listThreads(requesterSubjectId: string, category?: string): readonly InboxThread[] {
    return Object.freeze([...this.threads.values()].filter((thread) =>
      (!category || thread.category === category) && thread.participants.some((participant) => participant.subjectId === requesterSubjectId)));
  }

  sendMessage(input: {
    readonly threadId: string;
    readonly senderSubjectId: string;
    readonly content: string;
    readonly attachments?: readonly InboxAttachment[];
    readonly channel?: InboxChannel;
    readonly dataClassification?: InboxDataClassification;
    readonly consentScopeId?: string;
    readonly encrypted?: boolean;
  }, messageId = crypto.randomUUID(), now = new Date().toISOString()): InboxMessage {
    const thread = this.threads.get(input.threadId);
    if (!thread || !thread.participants.some((participant) => participant.subjectId === input.senderSubjectId)) {
      throw new TypeError('Sender is not an authorized thread participant');
    }
    if (!input.content.trim() && (!input.attachments || input.attachments.length === 0)) {
      throw new TypeError('Message content or an attachment is required');
    }

    const channel = input.channel ?? 'in_app';
    const dataClassification = input.dataClassification ?? 'standard';
    if (channel === 'sms' && dataClassification === 'phi' && (!input.encrypted || !input.consentScopeId)) {
      throw new TypeError('PHI in SMS requires active consent and encryption');
    }

    if (dataClassification === 'phi') {
      if (!input.consentScopeId) throw new TypeError('PHI message requires active consent');
      const scope = this.safety.consentStore?.getScope(input.consentScopeId);
      if (!scope || scope.status !== 'active' || scope.consentId !== input.consentScopeId) {
        throw new TypeError('PHI message requires active consent');
      }
      if (channel === 'sms' && input.encrypted !== true) {
        throw new TypeError('PHI in SMS requires active consent and encryption');
      }
      const consent = this.safety.consentStore?.checkConsent(input.senderSubjectId, {
        category: thread.category,
        facilityId: thread.context,
        dataType: 'phi',
        purpose: 'care_conversation',
        channel,
      }, new Date(now));
      if (!consent?.granted) throw new TypeError(`PHI message requires active consent: ${consent?.reason ?? 'missing consent store'}`);
    }

    if (this.safety.rateLimiter) {
      const result = this.safety.rateLimiter.check(input.senderSubjectId, Date.parse(now));
      if (!result.allowed) throw new TypeError(`Inbox rate limit exceeded; retry at ${result.retryAt ?? 'later'}`);
    }

    const spamKey = `${input.threadId}:${input.senderSubjectId}:${input.content.trim().toLowerCase()}`;
    const repeatedInWindow = (this.repeatedContent.get(spamKey) ?? 0) + 1;
    this.repeatedContent.set(spamKey, repeatedInWindow);
    const spam = detectInboxSpam({ content: input.content, repeatedInWindow });
    if (spam.spam) throw new TypeError(`Inbox message rejected as spam: ${spam.reason}`);

    const message: InboxMessage = Object.freeze({
      messageId,
      threadId: input.threadId,
      senderSubjectId: input.senderSubjectId,
      content: input.content,
      attachments: Object.freeze([...(input.attachments ?? [])]),
      status: 'sent',
      channel,
      dataClassification,
      ...(input.consentScopeId !== undefined ? { consentScopeId: input.consentScopeId } : {}),
      encrypted: input.encrypted ?? false,
      sentAt: now,
    });
    this.messages.set(input.threadId, [...(this.messages.get(input.threadId) ?? []), message]);
    this.threads.set(input.threadId, Object.freeze({ ...thread, lastMessageAt: now }));
    return message;
  }

  listMessages(threadId: string, requesterSubjectId: string): readonly InboxMessage[] {
    const thread = this.threads.get(threadId);
    if (!thread || !thread.participants.some((participant) => participant.subjectId === requesterSubjectId)) {
      return Object.freeze([]);
    }
    return Object.freeze([...(this.messages.get(threadId) ?? [])]);
  }

  markRead(input: { readonly threadId: string; readonly subjectId: string; readonly messageId: string }, now = new Date().toISOString()): MessageReadReceipt {
    const thread = this.threads.get(input.threadId);
    if (!thread || !thread.participants.some((participant) => participant.subjectId === input.subjectId)) {
      throw new TypeError('Reader is not an authorized thread participant');
    }
    if (!(this.messages.get(input.threadId) ?? []).some((message) => message.messageId === input.messageId)) {
      throw new TypeError('Unknown message');
    }
    const receipt: MessageReadReceipt = Object.freeze({ ...input, readAt: now });
    this.readReceipts.set(input.threadId, [...(this.readReceipts.get(input.threadId) ?? []), receipt]);
    this.threads.set(input.threadId, Object.freeze({
      ...thread,
      participants: thread.participants.map((participant) => participant.subjectId === input.subjectId
        ? Object.freeze({ ...participant, lastReadAt: now })
        : participant),
    }));
    return receipt;
  }

  createLetsTalkThread(input: {
    readonly requesterSubjectId: string;
    readonly businessSubjectId: string;
    readonly card: { readonly cardId: string; readonly title: string; readonly category: string; readonly reference: string; readonly excerpt?: string };
  }, threadId = crypto.randomUUID(), now = new Date().toISOString(), messageId = crypto.randomUUID()): InboxThread {
    if (!input.requesterSubjectId.trim() || !input.businessSubjectId.trim() || !input.card.cardId.trim() || !input.card.title.trim()) {
      throw new TypeError('Let us talk requester, business and card are required');
    }
    const thread = this.createThread({
      participants: [
        { subjectId: input.requesterSubjectId, role: 'user' },
        { subjectId: input.businessSubjectId, role: 'business' },
      ],
      category: input.card.category,
      context: input.card.reference,
    }, threadId, now);
    const withCard: InboxThread = Object.freeze({ ...thread, sourceCard: Object.freeze({ ...input.card }) });
    this.threads.set(threadId, withCard);
    this.sendMessage({
      threadId,
      senderSubjectId: input.requesterSubjectId,
      content: "Hi, I'm interested in this product/service. Can you tell me more?",
      attachments: [{ attachmentId: crypto.randomUUID(), kind: 'feed_card', reference: input.card.cardId }],
    }, messageId, now);
    return this.threads.get(threadId) as InboxThread;
  }

  getUnreadCount(threadId: string, requesterSubjectId: string): number {
    const thread = this.threads.get(threadId);
    if (!thread || !thread.participants.some((participant) => participant.subjectId === requesterSubjectId)) {
      throw new TypeError('Unknown thread or unauthorized user');
    }
    const participant = thread.participants.find((item) => item.subjectId === requesterSubjectId);
    const lastReadAt = participant?.lastReadAt ? Date.parse(participant.lastReadAt) : 0;
    return (this.messages.get(threadId) ?? []).filter((message) => Date.parse(message.sentAt) > lastReadAt && message.senderSubjectId !== requesterSubjectId).length;
  }

  assignThread(threadId: string, requesterSubjectId: string, assigneeId: string, requesterRole: 'admin' | 'staff' | 'user' = 'admin'): InboxThread {
    if (requesterRole !== 'admin') throw new TypeError('Unauthorized thread assign');
    const thread = this.threads.get(threadId);
    if (!thread) throw new TypeError('Unknown thread');
    if (!assigneeId.trim()) throw new TypeError('Assignee is required');
    const updated = Object.freeze({ ...thread, assigneeId });
    this.threads.set(threadId, updated);
    return updated;
  }

  muteThread(threadId: string, requesterSubjectId: string): InboxThread {
    const thread = this.threads.get(threadId);
    if (!thread || !thread.participants.some((participant) => participant.subjectId === requesterSubjectId)) {
      throw new TypeError('Unknown thread or unauthorized user');
    }
    const mutedBy = [...(thread.mutedBy ?? []), requesterSubjectId].filter((id, index, values) => values.indexOf(id) === index);
    const updated = Object.freeze({ ...thread, mutedBy: Object.freeze(mutedBy) });
    this.threads.set(threadId, updated);
    return updated;
  }

  archiveThread(threadId: string): InboxThread {
    const thread = this.threads.get(threadId);
    if (!thread) throw new TypeError('Unknown thread');
    const updated = Object.freeze({ ...thread, status: 'archived' as const });
    this.threads.set(threadId, updated);
    return updated;
  }

  listReadReceipts(threadId: string, requesterSubjectId: string): readonly MessageReadReceipt[] {
    const thread = this.threads.get(threadId);
    if (!thread || !thread.participants.some((participant) => participant.subjectId === requesterSubjectId)) {
      return Object.freeze([]);
    }
    return Object.freeze([...(this.readReceipts.get(threadId) ?? [])]);
  }
}

