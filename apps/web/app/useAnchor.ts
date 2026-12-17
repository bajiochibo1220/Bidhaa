'use client';

import { useCallback, useEffect, useState } from 'react';

export interface AnchorRequirement {
  readonly requirementId: string;
  readonly label: string;
  readonly completed: boolean;
  readonly category?: string;
  readonly businessCount?: number;
}

export interface Anchor {
  readonly anchorId: string;
  readonly userId: string;
  readonly sourceType: string;
  readonly sourceId: string;
  readonly sourceTitle: string;
  readonly context: Readonly<Record<string, unknown>>;
  readonly requirements: readonly AnchorRequirement[];
  readonly quotes: readonly string[];
  readonly explorationHistory: readonly string[];
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly expiresAt?: string;
}

export function useAnchor() {
  const [anchor, setAnchor] = useState<Anchor | null>(null);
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
      const response = await fetch('/api/anchor', { headers: headers() as HeadersInit });
      if (!response.ok) throw new Error('Could not load anchor');
      const payload = await response.json() as { anchor: Anchor | null };
      setAnchor(payload.anchor);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load anchor');
    } finally {
      setLoading(false);
    }
  }, [headers]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const set = useCallback(async (input: Omit<Anchor, 'anchorId' | 'userId' | 'quotes' | 'explorationHistory' | 'createdAt' | 'updatedAt' | 'expiresAt'> & { readonly anchorId?: string; readonly expiresAt?: string }) => {
    const response = await fetch('/api/anchor', {
      method: 'POST',
      headers: { ...headers(), 'content-type': 'application/json' },
      body: JSON.stringify({
        anchorId: input.anchorId ?? crypto.randomUUID(),
        sourceType: input.sourceType,
        sourceId: input.sourceId,
        sourceTitle: input.sourceTitle,
        context: input.context,
        requirements: input.requirements,
        ...(input.expiresAt ? { expiresAt: input.expiresAt } : {}),
      }),
    });
    if (!response.ok) throw new Error('Could not set anchor');
    await refresh();
  }, [headers, refresh]);

  const update = useCallback(async (updates: Readonly<{ sourceTitle?: string; context?: Record<string, unknown>; requirements?: readonly AnchorRequirement[]; quotes?: readonly string[]; explorationHistory?: readonly string[] }>) => {
    if (!anchor) throw new Error('No anchor is active');
    const response = await fetch('/api/anchor', {
      method: 'PATCH',
      headers: { ...headers(), 'content-type': 'application/json' },
      body: JSON.stringify({ anchorId: anchor.anchorId, ...updates }),
    });
    if (!response.ok) throw new Error('Could not update anchor');
    await refresh();
  }, [anchor, headers, refresh]);

  const clear = useCallback(async () => {
    if (!anchor) return;
    const response = await fetch(`/api/anchor?anchorId=${encodeURIComponent(anchor.anchorId)}`, {
      method: 'DELETE',
      headers: headers() as HeadersInit,
    });
    if (!response.ok) throw new Error('Could not clear anchor');
    setAnchor(null);
  }, [anchor, headers]);

  return Object.freeze({ anchor, loading, error, refresh, set, update, clear });
}

export function useSetAnchor() {
  const anchor = useAnchor();
  return Object.freeze({ setAnchor: anchor.set, anchor: anchor.anchor, loading: anchor.loading, error: anchor.error });
}

export function useClearAnchor() {
  const anchor = useAnchor();
  return Object.freeze({ clearAnchor: anchor.clear, anchor: anchor.anchor, loading: anchor.loading, error: anchor.error });
}
