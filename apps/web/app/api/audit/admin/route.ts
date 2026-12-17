import { auditJson, auditLog, authenticate } from '../_runtime';

export function GET(request: Request): Response {
  const user = authenticate(request);
  if (!user) return auditJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  if (user.role !== 'admin') return auditJson({ error: 'Admin scope is required', code: 'FORBIDDEN' }, 403);
  const url = new URL(request.url);
  const category = url.searchParams.get('category');
  if (!category) return auditJson({ error: 'category is required for admin scope', code: 'VALIDATION' }, 400);
  const entries = auditLog.listAuthorized({ scope: 'admin', requesterId: user.userId, category }, 'admin');
  return auditJson({ entries });
}
