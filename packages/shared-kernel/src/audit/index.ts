export type AuditScope = 'self' | 'admin' | 'compliance';
export type AuditActorType = 'user' | 'admin' | 'system' | 'emergency' | 'api';

export interface AuditLogEntry {
  readonly logId: string;
  readonly actorId: string;
  readonly actorType: AuditActorType | 'person';
  readonly action: string;
  readonly entityType: string;
  readonly entityId: string;
  readonly category: string;
  readonly changes: Readonly<Record<string, unknown>>;
  readonly ipAddress?: string;
  readonly deviceInfo?: Readonly<Record<string, unknown>> | string;
  readonly userAgent: string;
  readonly metadata: Readonly<Record<string, unknown>>;
  readonly createdAt?: string;
  readonly ip?: string;
  readonly device?: string;
  readonly timestamp?: string;
}

export interface AuditLogQuery {
  readonly scope: AuditScope;
  readonly requesterId: string;
  readonly requesterRole?: 'user' | 'admin' | 'compliance';
  readonly category?: string;
  readonly action?: string;
  readonly entityType?: string;
  readonly entityId?: string;
  readonly from?: string;
  readonly to?: string;
}

export interface AuditRouteContract {
  readonly method: 'GET' | 'POST';
  readonly path: string;
  readonly requiredRole: 'authenticated' | 'admin' | 'compliance';
}

export interface AuditExport {
  readonly format: 'csv' | 'pdf';
  readonly status: 'source-bound';
  readonly filename: string;
  readonly content: string;
}

export function auditRouteContracts(): readonly AuditRouteContract[] {
  return Object.freeze([
    Object.freeze({ method: 'GET', path: '/api/audit/me', requiredRole: 'authenticated' }),
    Object.freeze({ method: 'GET', path: '/api/audit/admin', requiredRole: 'admin' }),
    Object.freeze({ method: 'GET', path: '/api/audit/compliance', requiredRole: 'compliance' }),
    Object.freeze({ method: 'POST', path: '/api/audit/export', requiredRole: 'authenticated' }),
  ]);
}

export function createAuditHookContracts(): Readonly<{ useAuditLog: 'filters'; useMyActivity: 'none' }> {
  return Object.freeze({ useAuditLog: 'filters', useMyActivity: 'none' });
}

export function createAuditExport(entries: readonly AuditLogEntry[], format: 'csv' | 'pdf', now = new Date()): AuditExport {
  const date = now.toISOString().slice(0, 10);
  const filename = `audit-log-${date}.${format}`;
  if (format === 'pdf') {
    return Object.freeze({ format, status: 'source-bound', filename, content: 'PDF renderer is not configured.' });
  }

  const columns = ['createdAt', 'actorId', 'actorType', 'action', 'entityType', 'entityId', 'category'];
  const escape = (value: unknown) => `"${String(value ?? '').replaceAll('"', '""')}"`;
  const rows = entries.map((entry) => columns.map((column) => escape(column === 'createdAt' ? entry.createdAt : entry[column as keyof AuditLogEntry])).join(','));
  return Object.freeze({ format, status: 'source-bound', filename, content: [columns.join(','), ...rows].join('\r\n') });
}

export class SharedImmutableAuditLog {
  private readonly entries: AuditLogEntry[] = [];
  private readonly retentionDays = new Map<string, number>();
  private readonly archived = new Set<string>();

  append(entry: AuditLogEntry): AuditLogEntry {
    if (!entry.logId?.trim() || !entry.actorId?.trim() || !entry.action?.trim() || !entry.entityType?.trim() || !entry.entityId?.trim() || !entry.category?.trim()) throw new TypeError('Audit log required fields are missing');
    if (!['user', 'admin', 'system', 'emergency', 'api', 'person'].includes(entry.actorType)) throw new TypeError('Audit log actorType is invalid');
    const createdAt = entry.createdAt ?? entry.timestamp;
    if (createdAt && Number.isNaN(Date.parse(createdAt))) throw new TypeError('Audit log createdAt is invalid');
    if (!createdAt) throw new TypeError('Audit log createdAt is required');

    const saved = Object.freeze({
      ...entry,
      changes: Object.freeze({ ...(entry.changes ?? {}) }),
      metadata: Object.freeze({ ...(entry.metadata ?? {}) }),
      createdAt,
    });
    this.entries.push(saved);
    return saved;
  }

  list(scopeOrQuery: AuditScope | AuditLogQuery, requesterId = '', category?: string): readonly AuditLogEntry[] {
    const query: AuditLogQuery = typeof scopeOrQuery === 'string'
      ? { scope: scopeOrQuery, requesterId, ...(category ? { category } : {}) }
      : scopeOrQuery;

    if (!query.requesterId?.trim()) return Object.freeze([]);
    if (query.requesterRole !== undefined && (
      (query.scope === 'admin' && query.requesterRole !== 'admin')
      || (query.scope === 'compliance' && query.requesterRole !== 'compliance')
    )) return Object.freeze([]);
    if (query.scope === 'admin' && !query.category?.trim()) return Object.freeze([]);

    return Object.freeze(this.entries.filter((entry) => {
      if (query.scope === 'self' && entry.actorId !== query.requesterId) return false;
      if (query.scope === 'admin' && entry.category !== query.category) return false;
      if (query.category && entry.category !== query.category) return false;
      if (query.action && entry.action !== query.action) return false;
      if (query.entityType && entry.entityType !== query.entityType) return false;
      if (query.entityId && entry.entityId !== query.entityId) return false;
      const timestamp = entry.createdAt ?? entry.timestamp ?? '';
      if (query.from && timestamp < query.from) return false;
      if (query.to && timestamp > query.to) return false;
      return true;
    }));
  }

  update(_logId: string, _changes: Partial<AuditLogEntry>): never {
    throw new TypeError('Audit log entries are immutable');
  }

  remove(_logId: string): never {
    throw new TypeError('Audit log entries are immutable');
  }

  listAuthorized(query: AuditLogQuery, role: 'user' | 'admin' | 'compliance'): readonly AuditLogEntry[] {
    if (query.scope === 'admin' && role !== 'admin') return Object.freeze([]);
    if (query.scope === 'compliance' && role !== 'compliance') return Object.freeze([]);
    return this.list({ ...query, requesterRole: role });
  }

  configureRetention(category: string, days: number, action: 'archive' | 'delete'): boolean {
    if (!category.trim() || !Number.isSafeInteger(days) || days < 1) throw new TypeError('Audit retention category and positive days are required');
    if (action !== 'archive') throw new TypeError('Audit records may only be archived, never deleted');
    this.retentionDays.set(category, days);
    return true;
  }

  archive(logId: string): boolean {
    if (!this.entries.some((entry) => entry.logId === logId)) return false;
    this.archived.add(logId);
    return true;
  }

  isArchived(logId: string): boolean {
    return this.archived.has(logId);
  }
}
