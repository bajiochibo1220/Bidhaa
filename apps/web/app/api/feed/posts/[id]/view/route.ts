import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../../_auth';

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const { id } = await context.params;
  let body: { durationMs?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  const durationMs = typeof body.durationMs === 'number' ? body.durationMs : null;
  if (body.durationMs !== undefined && typeof body.durationMs !== 'number') {
    return Response.json({ error: 'View duration is invalid.', code: 'VALIDATION' }, { status: 400 });
  }
  if (durationMs !== null && (!Number.isSafeInteger(durationMs) || durationMs < 0 || durationMs > 86_400_000)) {
    return Response.json({ error: 'View duration is invalid.', code: 'VALIDATION' }, { status: 400 });
  }
  try {
    const database = createDatabaseClient();
    const post = await database.socialFeedPost.findFirst({ where: { id, status: 'published', visibility: 'public' }, select: { id: true } });
    if (!post) return Response.json({ error: 'Post not found', code: 'NOT_FOUND' }, { status: 404 });
    await database.socialFeedPostView.upsert({
      where: { postId_userId: { postId: id, userId: actor.userId } },
      create: durationMs === null
        ? { id: crypto.randomUUID(), postId: id, userId: actor.userId }
        : { id: crypto.randomUUID(), postId: id, userId: actor.userId, durationMs },
      update: durationMs === null
        ? { viewedAt: new Date() }
        : { viewedAt: new Date(), durationMs },
    });
    return Response.json({ event: 'feed.post.viewed', viewed: true });
  } catch {
    return Response.json({ error: 'View could not be recorded', code: 'FEED_UNAVAILABLE' }, { status: 503 });
  }
}
