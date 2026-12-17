'use client';

import { useEffect, useMemo, useState } from 'react';

export type AIUserRole = 'public' | 'admin' | 'provider';

export interface AIContextSnapshot {
  readonly url: string;
  readonly category: string;
  readonly page: string;
  readonly userRole: AIUserRole;
  readonly activeAnchorId?: string;
  readonly previousThreadIds: readonly string[];
}

export function useAIContext() {
  const [activeAnchorId, setActiveAnchorId] = useState<string | undefined>(() =>
    typeof window === 'undefined' ? undefined : window.sessionStorage.getItem('bidhaalink-active-anchor') ?? undefined
  );
  const [pathname, setPathname] = useState(() =>
    typeof window === 'undefined' ? '/' : window.location.pathname
  );

  useEffect(() => {
    const update = () => {
      setPathname(window.location.pathname);
      setActiveAnchorId(window.sessionStorage.getItem('bidhaalink-active-anchor') ?? undefined);
    };
    window.addEventListener('popstate', update);
    const interval = window.setInterval(update, 500);
    return () => {
      window.removeEventListener('popstate', update);
      window.clearInterval(interval);
    };
  }, []);

  const context = useMemo<AIContextSnapshot>(() => {
    const segment = pathname.split('?')[0]?.split('/').filter(Boolean)[0];
    let previousThreadIds: readonly string[] = [];
    if (typeof window !== 'undefined') {
      try {
        previousThreadIds = JSON.parse(window.sessionStorage.getItem('bidhaalink-ai-thread-history') ?? '[]') as readonly string[];
      } catch {
        previousThreadIds = [];
      }
    }
    return Object.freeze({
      url: pathname,
      category: segment || 'all',
      page: segment || 'home',
      userRole: 'public',
      ...(activeAnchorId ? { activeAnchorId } : {}),
      previousThreadIds,
    });
  }, [activeAnchorId, pathname]);

  return context;
}
