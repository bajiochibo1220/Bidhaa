import { auditJson, auditLog, authenticate, createAuditExport } from '../_runtime';

export async function POST(request: Request): Promise<Response> {
  const user = authenticate(request);
  if (!user) return auditJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  let body: { format?: unknown };
  try {
    body = await request.json();
  } catch {
    return auditJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  if (body.format !== 'csv' && body.format !== 'pdf') return auditJson({ error: 'format must be csv or pdf', code: 'VALIDATION' }, 400);
  const entries = auditLog.list({ scope: 'compliance', requesterId: user.userId }, 'compliance');
  const exported = createAuditExport(entries, body.format);
  if (body.format === 'pdf') return auditJson(exported, 409);
  return auditJson(exported);
}
