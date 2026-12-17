'use client';

import { useCallback, useEffect, useState } from 'react';

export interface RegistryCategory {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly icon: string;
  readonly order: number;
  readonly hasSubTypes: boolean;
  readonly status: 'active' | 'inactive';
}

export interface RegistrySubType {
  readonly id: string;
  readonly categoryId: string;
  readonly name: string;
  readonly slug: string;
  readonly status: 'active' | 'inactive';
}

export interface RegistryRoleType {
  readonly id: string;
  readonly categoryId: string;
  readonly subTypeId?: string;
  readonly name: string;
  readonly slug: string;
  readonly dashboardLayoutId: string;
  readonly isProtected: boolean;
  readonly status: 'active' | 'inactive';
}

async function readPayload<T>(response: Response, fallback: string): Promise<T> {
  if (!response.ok) {
    let message = `${fallback} (HTTP ${response.status})`;
    try {
      const payload: unknown = await response.json();
      if (typeof payload === 'object' && payload !== null && 'error' in payload && typeof payload.error === 'string') {
        message = payload.error;
      }
    } catch {
      throw new Error(message);
    }
    throw new Error(message);
  }
  return await response.json() as T;
}

export function useCategories() {
  const [categories, setCategories] = useState<readonly RegistryCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const payload = await readPayload<{ categories: readonly RegistryCategory[] }>(
        await fetch('/api/registry/categories'),
        'Could not load categories',
      );
      setCategories(payload.categories);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load categories');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);
  return Object.freeze({ categories, loading, error, refresh });
}

export function useSubTypes(categorySlug: string) {
  const [subTypes, setSubTypes] = useState<readonly RegistrySubType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    void fetch(`/api/registry/categories/${encodeURIComponent(categorySlug)}/sub-types`)
      .then((response) => readPayload<{ subTypes: readonly RegistrySubType[] }>(response, 'Could not load category sub-types'))
      .then((payload) => { if (active) setSubTypes(payload.subTypes); })
      .catch((cause: unknown) => { if (active) setError(cause instanceof Error ? cause.message : 'Could not load category sub-types'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [categorySlug]);
  return Object.freeze({ subTypes, loading, error });
}

export function useRoleTypes(categorySlug: string) {
  const [roleTypes, setRoleTypes] = useState<readonly RegistryRoleType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    void fetch(`/api/registry/role-types?category=${encodeURIComponent(categorySlug)}`)
      .then((response) => readPayload<{ roleTypes: readonly RegistryRoleType[] }>(response, 'Could not load role types'))
      .then((payload) => { if (active) setRoleTypes(payload.roleTypes); })
      .catch((cause: unknown) => { if (active) setError(cause instanceof Error ? cause.message : 'Could not load role types'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [categorySlug]);
  return Object.freeze({ roleTypes, loading, error });
}

export function useProvisioning() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const provision = useCallback(async (input: Readonly<Record<string, unknown>>) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/registry/provision', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(input),
      });
      return await readPayload<unknown>(response, 'Could not provision business');
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : 'Could not provision business';
      setError(message);
      throw new Error(message, { cause });
    } finally {
      setLoading(false);
    }
  }, []);

  return Object.freeze({ provision, loading, error });
}
