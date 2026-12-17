'use client';

import { useCallback, useState } from 'react';

export type MatchingTargetType = 'business' | 'product' | 'service' | 'job' | 'course' | 'person' | 'opportunity';

export interface MatchingResult {
  readonly candidate: {
    readonly candidateId: string;
    readonly entityId: string;
    readonly attributes: Readonly<Record<string, string | number | boolean>>;
  };
  readonly score: number;
  readonly reasons: readonly string[];
}

export function useMatch(initialTargetType: MatchingTargetType = 'business') {
  const [targetType, setTargetType] = useState(initialTargetType);
  const [matches, setMatches] = useState<readonly MatchingResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const find = useCallback(async (text: string) => {
    const normalized = text.trim();
    if (!normalized) throw new Error('Enter a search query');
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/match/find', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-bidhaalink-user-id': 'demo-public-user',
          'x-bidhaalink-role': 'public',
        },
        body: JSON.stringify({ text: normalized, targetType }),
      });
      if (!response.ok) {
        const payload = await response.json() as { error?: string };
        throw new Error(payload.error ?? 'Matching request failed');
      }
      const payload = await response.json() as { matches: readonly MatchingResult[] };
      setMatches(payload.matches);
      return payload.matches;
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : 'Matching request failed';
      setError(message);
      setMatches([]);
      throw cause;
    } finally {
      setLoading(false);
    }
  }, [targetType]);

  return Object.freeze({ targetType, setTargetType, matches, loading, error, find });
}
