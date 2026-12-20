import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../_auth';
export async function POST(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  const userId = actor?.userId;
  let body: { postId?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (!userId) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  if (typeof body.postId !== 'string') return Response.json({ error: 'postId is required', code: 'VALIDATION' }, { status: 400 });
  try {
    const database = createDatabaseClient();
    await database.socialNotInterested.upsert({
      where: { userId_postId: { userId, postId: body.postId } },
      create: { id: crypto.randomUUID(), userId, postId: body.postId, undoUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
      update: { undoUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
    });
    return Response.json({ hidden: true, event: 'feed.user.not_interested' }, { status: 201 });
  } catch { return Response.json({ error: 'Preference could not be saved', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}
