import { getHealthTopLevelAdminRoles } from '../../../../../../../domains/health/src/public-information/index.ts';

export function GET(): Response {
  return Response.json({
    roles: getHealthTopLevelAdminRoles(),
    financeAdminCreated: false,
  });
}

export async function POST(request: Request): Promise<Response> {
  const role = request.headers.get('x-bidhaalink-role')?.trim();
  let body: { role?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 });
  }
  if (role !== 'super_admin') {
    return Response.json({ error: 'Only a trusted Health Super Admin can create top-level admins', code: 'FORBIDDEN' }, { status: 403 });
  }
  if (typeof body.role !== 'string' || !getHealthTopLevelAdminRoles().includes(body.role)) {
    return Response.json({ error: 'Invalid or forbidden Health admin role', code: 'VALIDATION' }, { status: 400 });
  }
  return Response.json({
    error: 'Health admin persistence is not configured',
    code: 'ADMIN_PROVIDER_UNCONFIGURED',
  }, { status: 503 });
}
