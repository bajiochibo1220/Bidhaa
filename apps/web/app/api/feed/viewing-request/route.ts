export async function POST(request: Request): Promise<Response> {
  if (!request.headers.get('x-bidhaalink-user-id')) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  let body: { propertyId?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (typeof body.propertyId !== 'string') return Response.json({ error: 'propertyId is required', code: 'VALIDATION' }, { status: 400 });
  return Response.json({ error: 'Viewing request delivery is not configured', code: 'VIEWING_UNCONFIGURED', event: 'feed.viewing.blocked' }, { status: 503 });
}
