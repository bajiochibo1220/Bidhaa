'use client';

import { useCallback, useEffect, useState } from 'react';

export interface FavouriteFilters {
  readonly query?: string;
  readonly category?: string;
  readonly entityType?: string;
}

export interface Favourite {
  readonly favouriteId: string;
  readonly userId: string;
  readonly entityType: string;
  readonly entityId: string;
  readonly category: string;
  readonly customLabel?: string;
  readonly notes?: string;
  readonly order: number;
  readonly folderId?: string;
  readonly savedAt: string;
}

export interface FavouriteFolder {
  readonly folderId: string;
  readonly userId: string;
  readonly label: string;
  readonly name?: string;
  readonly icon?: string;
  readonly order: number;
}

function headers(): HeadersInit {
  return {
    'x-bidhaalink-user-id': 'demo-public-user',
    'x-bidhaalink-role': 'public',
  };
}

export function useFavourites(filters: FavouriteFilters = {}) {
  const [favourites, setFavourites] = useState<readonly Favourite[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams();
    if (filters.query) params.set('query', filters.query);
    if (filters.category) params.set('category', filters.category);
    if (filters.entityType) params.set('entityType', filters.entityType);
    try {
      const response = await fetch(`/api/favourites${params.size ? `?${params.toString()}` : ''}`, { headers: headers() });
      if (!response.ok) throw new Error('Could not load favourites');
      const payload = await response.json() as { favourites: readonly Favourite[] };
      setFavourites(payload.favourites);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load favourites');
    } finally {
      setLoading(false);
    }
  }, [filters.category, filters.entityType, filters.query]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return Object.freeze({ favourites, loading, error, refresh });
}

export function useAddFavourite() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const add = useCallback(async (input: { entityType: string; entityId: string; category: string; customLabel?: string; notes?: string }) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/favourites', {
        method: 'POST',
        headers: { ...headers(), 'content-type': 'application/json' },
        body: JSON.stringify(input),
      });
      if (!response.ok) {
        const payload = await response.json() as { error?: string };
        throw new Error(payload.error ?? 'Could not add favourite');
      }
      return await response.json() as { favourite: Favourite };
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not add favourite');
      throw cause;
    } finally {
      setLoading(false);
    }
  }, []);
  return Object.freeze({ add, loading, error });
}

export function useRemoveFavourite() {
  const remove = useCallback(async (favouriteId: string) => {
    const response = await fetch(`/api/favourites/${encodeURIComponent(favouriteId)}`, { method: 'DELETE', headers: headers() });
    if (!response.ok) throw new Error('Could not remove favourite');
  }, []);
  return Object.freeze({ remove });
}

export function useFavouriteFolders() {
  const [folders, setFolders] = useState<readonly FavouriteFolder[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/favourites/folders', { headers: headers() });
      if (!response.ok) throw new Error('Could not load folders');
      const payload = await response.json() as { folders: readonly FavouriteFolder[] };
      setFolders(payload.folders);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load folders');
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);
  const create = useCallback(async (name: string, icon = 'folder') => {
    const response = await fetch('/api/favourites/folders', {
      method: 'POST',
      headers: { ...headers(), 'content-type': 'application/json' },
      body: JSON.stringify({ name, icon }),
    });
    if (!response.ok) throw new Error('Could not create folder');
    await refresh();
  }, [refresh]);
  return Object.freeze({ folders, loading, error, refresh, create });
}

export function useReorderFavourites() {
  const reorder = useCallback(async (favouriteIds: readonly string[]) => {
    for (const [order, favouriteId] of favouriteIds.entries()) {
      const response = await fetch(`/api/favourites/${encodeURIComponent(favouriteId)}`, {
        method: 'PATCH',
        headers: { ...headers(), 'content-type': 'application/json' },
        body: JSON.stringify({ order }),
      });
      if (!response.ok) throw new Error('Could not reorder favourites');
    }
  }, []);
  return Object.freeze({ reorder });
}
