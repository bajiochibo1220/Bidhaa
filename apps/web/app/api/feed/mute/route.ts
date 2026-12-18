import { createDatabaseClient } from '@bidhaalink/database';
export async function POST(request: Request): Promise<Response> {
  const muterId = request.headers.get('x-bidhaalink-user-id')?.trim();
  let body: { mutedId?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (!muterId) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  if (typeof body.mutedId !== 'string') return Response.json({ error: 'mutedId is required', code: 'VALIDATION' }, { status: 400 });
  try {
    const database = createDatabaseClient();
    await database.socialMute.upsert({ where: { muterId_mutedId: { muterId, mutedId: body.mutedId } }, create: { id: crypto.randomUUID(), muterId, mutedId: body.mutedId }, update: {} });
    return Response.json({ muted: true, event: 'feed.user.muted' }, { status: 201 });
  } catch { return Response.json({ error: 'User could not be muted', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}
