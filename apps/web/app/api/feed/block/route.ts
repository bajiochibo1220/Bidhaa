import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../_auth';
export async function POST(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  const blockerId = actor?.userId;
  let body: { blockedId?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (!blockerId) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  if (typeof body.blockedId !== 'string') return Response.json({ error: 'blockedId is required', code: 'VALIDATION' }, { status: 400 });
  if (body.blockedId === blockerId) return Response.json({ error: 'You cannot block your own account.', code: 'VALIDATION' }, { status: 400 });
  try {
    const database = createDatabaseClient();
    await database.socialBlock.upsert({ where: { blockerId_blockedId: { blockerId, blockedId: body.blockedId } }, create: { id: crypto.randomUUID(), blockerId, blockedId: body.blockedId }, update: {} });
    return Response.json({ blocked: true, event: 'feed.user.blocked' }, { status: 201 });
  } catch { return Response.json({ error: 'User could not be blocked', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}
