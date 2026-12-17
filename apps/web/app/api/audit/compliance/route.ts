import { auditJson, auditLog, authenticate } from '../_runtime';

export function GET(request: Request): Response {
  const user = authenticate(request);
  if (!user) return auditJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  if (user.role !== 'compliance') return auditJson({ error: 'Compliance scope is required', code: 'FORBIDDEN' }, 403);
  const url = new URL(request.url);
  const entries = auditLog.listAuthorized({
    scope: 'compliance',
    requesterId: user.userId,
    ...(url.searchParams.get('category') ? { category: url.searchParams.get('category')! } : {}),
    ...(url.searchParams.get('action') ? { action: url.searchParams.get('action')! } : {}),
    ...(url.searchParams.get('entityType') ? { entityType: url.searchParams.get('entityType')! } : {}),
    ...(url.searchParams.get('entityId') ? { entityId: url.searchParams.get('entityId')! } : {}),
  }, 'compliance');
  return auditJson({ entries });
}
