import { auditJson, auditLog, authenticate } from '../_runtime';

export function GET(request: Request): Response {
  const user = authenticate(request);
  if (!user) return auditJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  const url = new URL(request.url);
  const entries = auditLog.list({
    scope: 'self',
    requesterId: user.userId,
    ...(url.searchParams.get('category') ? { category: url.searchParams.get('category')! } : {}),
    ...(url.searchParams.get('action') ? { action: url.searchParams.get('action')! } : {}),
  });
  return auditJson({ entries });
}
