import { SharedImmutableAuditLog, type AuditLogEntry } from '../../../../../packages/shared-kernel/src/audit/index';
export { createAuditExport } from '../../../../../packages/shared-kernel/src/audit/index';

type RuntimeGlobal = typeof globalThis & {
  bidhaaLinkAuditLog?: SharedImmutableAuditLog;
};

const runtime = globalThis as RuntimeGlobal;
runtime.bidhaaLinkAuditLog ??= new SharedImmutableAuditLog();
export const auditLog = runtime.bidhaaLinkAuditLog;

export function authenticate(request: Request): { readonly userId: string; readonly role: 'public' | 'admin' | 'compliance' } | null {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  const role = request.headers.get('x-bidhaalink-role')?.trim();
  if (!userId || (role !== 'public' && role !== 'admin' && role !== 'compliance')) return null;
  return Object.freeze({ userId, role });
}

export function auditJson(value: unknown, status = 200): Response {
  return Response.json(value, { status });
}

function seed(): void {
  const entries: readonly AuditLogEntry[] = [
    { logId: 'audit-066-1', actorId: 'demo-public-user', actorType: 'user', action: 'login', entityType: 'session', entityId: 'session-066', category: 'auth', changes: { before: null, after: { status: 'active' } }, ipAddress: '127.0.0.1', deviceInfo: { type: 'phone' }, userAgent: 'demo', metadata: { prompt: 66 }, createdAt: '2026-12-15T09:12:00.000Z' },
    { logId: 'audit-066-2', actorId: 'demo-admin', actorType: 'admin', action: 'permission_change', entityType: 'sub-admin', entityId: 'admin-067', category: 'admin', changes: { before: { permission: 'read' }, after: { permission: 'write' } }, ipAddress: '127.0.0.1', deviceInfo: { type: 'desktop' }, userAgent: 'demo', metadata: { prompt: 66 }, createdAt: '2026-12-15T09:18:00.000Z' },
  ];
  for (const entry of entries) {
    try {
      auditLog.append(entry);
    } catch {
      // Duplicate seeding is harmless for the process-local store.
    }
  }
}

seed();
