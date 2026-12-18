export async function POST(request: Request): Promise<Response> {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  let body: { cardId?: unknown; message?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (!userId) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  if (typeof body.cardId !== 'string') return Response.json({ error: 'Card context is required', code: 'VALIDATION' }, { status: 400 });
  return Response.json({ error: 'Inbox delivery adapter is not configured', code: 'DM_UNCONFIGURED', cardId: body.cardId }, { status: 503 });
}
