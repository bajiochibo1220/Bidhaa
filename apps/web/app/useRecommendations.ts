'use client';

import { useCallback, useEffect, useState } from 'react';

export interface RecommendationResult {
  readonly candidate: {
    readonly entityId: string;
    readonly category: string;
    readonly location?: string;
  };
  readonly score: number;
  readonly reasons: readonly string[];
  readonly personalized: boolean;
}

export function useRecommendations(kind: 'feed' | 'businesses' | 'products' = 'feed') {
  const [results, setResults] = useState<readonly RecommendationResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [personalized, setPersonalized] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/recommendations/${kind}`, {
        headers: {
          'x-bidhaalink-user-id': 'demo-public-user',
          'x-bidhaalink-role': 'public',
          'x-bidhaalink-location': 'Nairobi',
        },
      });
      if (!response.ok) throw new Error('Could not load recommendations');
      const payload = await response.json() as { recommendations: readonly RecommendationResult[]; personalized: boolean };
      setResults(payload.recommendations);
      setPersonalized(payload.personalized);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load recommendations');
    } finally {
      setLoading(false);
    }
  }, [kind]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const reset = useCallback(() => {
    void fetch('/api/recommendations/preferences', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-bidhaalink-user-id': 'demo-public-user', 'x-bidhaalink-role': 'public' },
      body: JSON.stringify({ action: 'reset' }),
    }).finally(() => {
      setPersonalized(false);
      void refresh();
    });
  }, [refresh]);

  const tune = useCallback(async (action: 'more' | 'less', category: string) => {
    await fetch('/api/recommendations/preferences', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-bidhaalink-user-id': 'demo-public-user', 'x-bidhaalink-role': 'public' },
      body: JSON.stringify({ action, category }),
    });
    await refresh();
  }, [refresh]);

  const optOut = useCallback(async () => {
    await fetch('/api/recommendations/preferences', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-bidhaalink-user-id': 'demo-public-user', 'x-bidhaalink-role': 'public' },
      body: JSON.stringify({ action: 'opt-out' }),
    });
    setPersonalized(false);
    await refresh();
  }, [refresh]);

  const consent = useCallback(async (enabled: boolean) => {
    await fetch('/api/recommendations/preferences', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-bidhaalink-user-id': 'demo-public-user', 'x-bidhaalink-role': 'public' },
      body: JSON.stringify({ action: 'consent', consent: enabled }),
    });
    setPersonalized(enabled);
    await refresh();
  }, [refresh]);

  return Object.freeze({ results, loading, error, personalized, refresh, reset, tune, optOut, consent });
}

export function useResetRecommendations() {
  const recommendations = useRecommendations('feed');
  return Object.freeze({ resetRecommendations: recommendations.reset, optOut: recommendations.optOut, loading: recommendations.loading });
}
