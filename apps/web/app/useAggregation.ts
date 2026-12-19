'use client';

import { useCallback, useEffect, useState } from 'react';

export interface DirectoryEntity {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly location: string;
  readonly region?: string;
  readonly rating: number;
  readonly price?: number;
  readonly currency?: string;
  readonly specialties: readonly string[];
  readonly availability: string;
  readonly verification: string;
  readonly attributes?: Readonly<Record<string, unknown>>;
}

export interface DirectoryComparison {
  readonly entityNames: readonly string[];
  readonly rows: readonly (readonly [string, readonly unknown[], boolean])[];
}

export async function responseError(response: Response, fallback: string): Promise<Error> {
  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    return new Error(`${fallback} (HTTP ${response.status})`);
  }
  if (
    typeof payload === 'object' &&
    payload !== null &&
    'error' in payload &&
    typeof payload.error === 'string'
  ) {
    return new Error(payload.error);
  }
  return new Error(`${fallback} (HTTP ${response.status})`);
}

export function useCategoryDirectory(category: string, filters: Readonly<Record<string, string>> = {}) {
  const [entities, setEntities] = useState<readonly DirectoryEntity[]>([]);
  const [complete, setComplete] = useState<boolean | null>(null);
  const [dataSource, setDataSource] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams(filters);
    try {
      const response = await fetch(`/api/aggregation/${encodeURIComponent(category)}${params.size ? `?${params.toString()}` : ''}`);
      if (!response.ok) throw await responseError(response, 'Could not load category directory');
      const payload = await response.json() as {
        entities: readonly DirectoryEntity[];
        complete?: boolean;
        dataSource?: string;
      };
      setEntities(payload.entities);
      setComplete(payload.complete ?? false);
      setDataSource(payload.dataSource ?? null);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load category directory');
    } finally {
      setLoading(false);
    }
  }, [category, JSON.stringify(filters)]);
  useEffect(() => { void refresh(); }, [refresh]);
  return Object.freeze({ entities, complete, dataSource, loading, error, refresh });
}

export function useBestOfLists(category: string) {
  const [entities, setEntities] = useState<readonly DirectoryEntity[]>([]);
  const [complete, setComplete] = useState<boolean | null>(null);
  const [dataSource, setDataSource] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    setLoading(true);
    fetch(`/api/aggregation/${encodeURIComponent(category)}/best-of`)
      .then(async (response) => {
        if (!response.ok) throw await responseError(response, 'Could not load best-of list');
        return await response.json() as {
          entities: readonly DirectoryEntity[];
          complete?: boolean;
          dataSource?: string;
        };
      })
      .then((payload) => {
        setEntities(payload.entities);
        setComplete(payload.complete ?? false);
        setDataSource(payload.dataSource ?? null);
      })
      .catch((cause) => setError(cause instanceof Error ? cause.message : 'Could not load best-of list'))
      .finally(() => setLoading(false));
  }, [category]);
  return Object.freeze({ entities, complete, dataSource, loading, error });
}

export function useCompare(entityIds: readonly string[]) {
  const [comparison, setComparison] = useState<DirectoryComparison | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const compare = useCallback(async () => {
    if (entityIds.length < 2 || entityIds.length > 4) throw new Error('Comparison requires between 2 and 4 entities');
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/aggregation/compare', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ids: entityIds }),
      });
      if (!response.ok) throw await responseError(response, 'Could not compare entities');
      const payload = await response.json() as {
        comparison: DirectoryComparison['rows'];
        entityNames: readonly string[];
      };
      setComparison({ entityNames: payload.entityNames, rows: payload.comparison });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not compare entities');
    } finally {
      setLoading(false);
    }
  }, [entityIds]);
  return Object.freeze({ comparison, loading, error, compare });
}
