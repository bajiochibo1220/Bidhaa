'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export interface AIChatThread {
  readonly threadId: string;
  readonly userId: string;
  readonly title: string;
  readonly contextCategory?: string;
  readonly contextEntityType?: string;
  readonly contextEntityId?: string;
  readonly contextEntity?: string;
  readonly createdAt: string;
}

export interface AIChatMessage {
  readonly messageId: string;
  readonly threadId: string;
  readonly role: 'user' | 'assistant' | 'system';
  readonly content: string;
  readonly attachments: readonly string[];
  readonly metadata: Readonly<Record<string, unknown>>;
  readonly createdAt: string;
}

export type AIRichResponse =
  | { readonly kind: 'text'; readonly text: string }
  | { readonly kind: 'card'; readonly title: string; readonly href?: string }
  | { readonly kind: 'emergency'; readonly emergencyId: 'sos'; readonly nearestErEnabled: false }
  | { readonly kind: 'rich'; readonly text: string; readonly suggestedFollowUps: readonly string[]; readonly cards: readonly { readonly title: string; readonly href?: string }[] };

const DEMO_HEADERS = {
  'x-bidhaalink-user-id': 'demo-public-user',
  'x-bidhaalink-role': 'public',
};

export function useAIChat(enabled: boolean) {
  const [threadId, setThreadId] = useState<string | null>(() => typeof window === 'undefined' ? null : window.sessionStorage.getItem('bidhaalink-ai-thread'));
  const [threads, setThreads] = useState<readonly AIChatThread[]>([]);
  const [messages, setMessages] = useState<readonly AIChatMessage[]>([]);
  const [streamText, setStreamText] = useState('');
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const initialThreadId = useRef(threadId);
  const initializedRef = useRef(false);

  const authHeaders = useCallback(() => ({
    ...DEMO_HEADERS,
    'x-bidhaalink-category': window.location.pathname.split('/').filter(Boolean)[0] ?? 'all',
    ...(window.sessionStorage.getItem('bidhaalink-active-anchor')
      ? { 'x-bidhaalink-anchor': window.sessionStorage.getItem('bidhaalink-active-anchor')! }
      : {}),
  }), []);

  const listChats = useCallback(async () => {
    const response = await fetch('/api/ai/chats', { headers: authHeaders() as HeadersInit });
    if (!response.ok) throw new Error('Could not load chats');
    const payload = await response.json() as { chats: readonly AIChatThread[] };
    setThreads(payload.chats);
  }, [authHeaders]);

  const openChat = useCallback(async (chatId: string) => {
    setError(null);
    const response = await fetch(`/api/ai/chats/${encodeURIComponent(chatId)}`, { headers: authHeaders() as HeadersInit });
    if (!response.ok) throw new Error(response.status === 403 ? 'That chat is not accessible' : 'Could not open chat');
    const payload = await response.json() as { chat: AIChatThread; messages: readonly AIChatMessage[] };
    setThreadId(payload.chat.threadId);
    window.sessionStorage.setItem('bidhaalink-ai-thread', payload.chat.threadId);
    setMessages(payload.messages);
  }, [authHeaders]);

  useEffect(() => {
    if (!enabled || initializedRef.current) return;
    initializedRef.current = true;
    const initialize = async () => {
      setInitializing(true);
      setLoading(true);
      try {
        await listChats();
        if (initialThreadId.current) await openChat(initialThreadId.current);
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : 'Could not load chats');
      } finally {
        setLoading(false);
        setInitializing(false);
      }
    };
    void initialize();
  }, [enabled, listChats, openChat]);

  const send = useCallback(async (content: string, attachments: readonly string[] = []): Promise<boolean> => {
    const normalized = content.trim();
    if (!normalized) throw new Error('Enter a message');
    setLoading(true);
    setError(null);
    setStreamText('');
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { ...authHeaders(), 'content-type': 'application/json', accept: 'text/event-stream' },
        body: JSON.stringify({ content: normalized, attachments, ...(threadId ? { threadId } : {}) }),
        signal: controller.signal,
      });
      if (!response.ok) {
        const payload = await response.json() as { error?: string };
        throw new Error(payload.error ?? 'Chat request failed');
      }
      if (!response.body) throw new Error('Streaming is unavailable');
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffered = '';
      let donePayload: { threadId?: string; richResponse?: AIRichResponse } | null = null;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffered += decoder.decode(value, { stream: true });
        const events = buffered.split('\n\n');
        buffered = events.pop() ?? '';
        for (const eventBlock of events) {
          const lines = eventBlock.split('\n');
          const eventName = lines.find((line) => line.startsWith('event: '))?.slice(7);
          const data = lines.find((line) => line.startsWith('data: '))?.slice(6);
          if (!data) continue;
          const payload = JSON.parse(data) as { text?: string; threadId?: string; richResponse?: AIRichResponse };
          if (eventName === 'chunk' && payload.text) setStreamText((previous) => previous + payload.text);
          if (eventName === 'done') donePayload = payload;
          if (eventName === 'meta' && payload.threadId) {
            setThreadId(payload.threadId);
            window.sessionStorage.setItem('bidhaalink-ai-thread', payload.threadId);
          }
        }
      }
      if (donePayload?.threadId) await openChat(donePayload.threadId);
      await listChats();
      return true;
    } catch (cause) {
      if ((cause as Error).name !== 'AbortError') setError(cause instanceof Error ? cause.message : 'Chat request failed');
      return false;
    } finally {
      setLoading(false);
      setStreamText('');
    }
  }, [authHeaders, listChats, openChat, threadId]);

  const newChat = useCallback(() => {
    abortRef.current?.abort();
    setThreadId(null);
    setMessages([]);
    setError(null);
    window.sessionStorage.removeItem('bidhaalink-ai-thread');
  }, []);

  const renameChat = useCallback(async (chatId: string, title: string) => {
    const response = await fetch(`/api/ai/chats/${encodeURIComponent(chatId)}/rename`, {
      method: 'POST',
      headers: { ...authHeaders(), 'content-type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    if (!response.ok) throw new Error('Could not rename chat');
    await listChats();
  }, [authHeaders, listChats]);

  const deleteChat = useCallback(async (chatId: string) => {
    const response = await fetch(`/api/ai/chats/${encodeURIComponent(chatId)}`, { method: 'DELETE', headers: authHeaders() as HeadersInit });
    if (!response.ok) throw new Error('Could not delete chat');
    if (threadId === chatId) newChat();
    await listChats();
  }, [authHeaders, listChats, newChat, threadId]);

  const exportChat = useCallback(async (chatId: string) => {
    const response = await fetch(`/api/ai/chats/${encodeURIComponent(chatId)}/export`, { method: 'POST', headers: authHeaders() as HeadersInit });
    if (!response.ok) throw new Error('Could not export chat');
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `chat-${chatId}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }, [authHeaders]);

  return Object.freeze({
    threadId,
    threads,
    messages,
    streamText,
    loading,
    initializing: enabled && (!initializedRef.current || initializing),
    error,
    send,
    newChat,
    openChat,
    renameChat,
    deleteChat,
    exportChat,
  });
}
