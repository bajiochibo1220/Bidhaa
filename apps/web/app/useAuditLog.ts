'use client';

import { useCallback, useEffect, useState } from 'react';

export interface AuditEntry {
  readonly logId: string;
  readonly actorId: string;
  readonly actorType: string;
  readonly action: string;
  readonly entityType: string;
  readonly entityId: string;
  readonly category: string;
  readonly createdAt: string;
}

export interface AuditFilters {
  readonly scope?: 'me' | 'admin' | 'compliance';
  readonly category?: string;
  readonly action?: string;
  readonly entityType?: string;
  readonly entityId?: string;
}

export function useAuditLog(initialFilters: AuditFilters = {}) {
  const [filters, setFilters] = useState(initialFilters);
  const [entries, setEntries] = useState<readonly AuditEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const headers = useCallback((role: 'public' | 'admin' | 'compliance') => ({
    'x-bidhaalink-user-id': role === 'admin' ? 'demo-admin' : role === 'compliance' ? 'demo-compliance' : 'demo-public-user',
    'x-bidhaalink-role': role,
  }), []);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    const scope = filters.scope ?? 'me';
    const role = scope === 'admin' ? 'admin' : scope === 'compliance' ? 'compliance' : 'public';
    const endpoint = scope === 'me' ? 'me' : scope;
    const params = new URLSearchParams();
    if (filters.category && filters.category !== 'all') params.set('category', filters.category);
    if (filters.action) params.set('action', filters.action);
    if (filters.entityType) params.set('entityType', filters.entityType);
    if (filters.entityId) params.set('entityId', filters.entityId);
    try {
      const response = await fetch(`/api/audit/${endpoint}${params.size ? `?${params.toString()}` : ''}`, { headers: headers(role) as HeadersInit });
      if (!response.ok) throw new Error('Could not load audit log');
      const payload = await response.json() as { entries: readonly AuditEntry[] };
      setEntries(payload.entries);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load audit log');
    } finally {
      setLoading(false);
    }
  }, [filters, headers]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const exportAudit = useCallback(async (format: 'csv' | 'pdf') => {
    const role = filters.scope === 'admin' ? 'admin' : filters.scope === 'compliance' ? 'compliance' : 'public';
    const response = await fetch('/api/audit/export', {
      method: 'POST',
      headers: { ...headers(role), 'content-type': 'application/json' },
      body: JSON.stringify({ format }),
    });
    const payload = await response.json() as { status: string; content?: string; reason?: string };
    if (!response.ok) throw new Error(payload.reason ?? 'Audit export is unavailable');
    if (format === 'csv' && payload.content) {
      const blob = new Blob([payload.content], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'audit-log.csv';
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [filters.scope, headers]);

  return Object.freeze({ filters, setFilters, entries, loading, error, refresh, exportAudit });
}

export function useMyActivity() {
  return useAuditLog({ scope: 'me' });
}
