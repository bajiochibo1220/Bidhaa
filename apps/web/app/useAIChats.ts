'use client';

import { useCallback, useEffect, useState } from 'react';
import type { AIChatThread } from './useAIChat';

export function useAIChats() {
  const [threads, setThreads] = useState<readonly AIChatThread[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const headers = useCallback(() => ({
    'x-bidhaalink-user-id': 'demo-public-user',
    'x-bidhaalink-role': 'public',
  }), []);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/ai/chats', { headers: headers() as HeadersInit });
      if (!response.ok) throw new Error('Could not load chat history');
      const payload = await response.json() as { chats: readonly AIChatThread[] };
      setThreads(payload.chats);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load chat history');
    } finally {
      setLoading(false);
    }
  }, [headers]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const rename = useCallback(async (threadId: string, title: string) => {
    const response = await fetch(`/api/ai/chats/${encodeURIComponent(threadId)}/rename`, {
      method: 'POST',
      headers: { ...headers(), 'content-type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    if (!response.ok) throw new Error('Could not rename chat');
    await refresh();
  }, [headers, refresh]);

  const remove = useCallback(async (threadId: string) => {
    const response = await fetch(`/api/ai/chats/${encodeURIComponent(threadId)}`, {
      method: 'DELETE',
      headers: headers() as HeadersInit,
    });
    if (!response.ok) throw new Error('Could not delete chat');
    await refresh();
  }, [headers, refresh]);

  const exportChat = useCallback(async (threadId: string) => {
    const response = await fetch(`/api/ai/chats/${encodeURIComponent(threadId)}/export`, {
      method: 'POST',
      headers: headers() as HeadersInit,
    });
    if (!response.ok) throw new Error('Could not export chat');
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `chat-${threadId}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }, [headers]);

  return Object.freeze({ threads, loading, error, refresh, rename, remove, exportChat });
}
