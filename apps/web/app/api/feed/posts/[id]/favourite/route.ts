import { randomUUID } from 'node:crypto';
import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../../_auth';

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Sign in to favourite a post.', code: 'UNAUTHORIZED' }, { status: 401 });
  const userId = actor.userId;
  const { id } = await context.params;
  try {
    const database = createDatabaseClient();
    const post = await database.socialFeedPost.findFirst({ where: { id, status: 'published', visibility: 'public', isDemo: false }, select: { id: true } });
    if (!post) return Response.json({ error: 'Post not found.', code: 'NOT_FOUND' }, { status: 404 });
    const existing = await database.socialFeedEngagement.findUnique({ where: { postId_userId_type: { postId: id, userId, type: 'favourite' } }, select: { id: true } });
    if (existing) { await database.socialFeedEngagement.delete({ where: { id: existing.id } }); return Response.json({ favourited: false }); }
    await database.socialFeedEngagement.create({ data: { id: randomUUID(), postId: id, userId, type: 'favourite' } });
    return Response.json({ favourited: true }, { status: 201 });
  } catch { return Response.json({ error: 'Post could not be favourited.', code: 'FEED_UNAVAILABLE' }, { status: 503 }); }
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Sign in to update your favourites.', code: 'UNAUTHORIZED' }, { status: 401 });
  const { id } = await context.params;
  try {
    const database = createDatabaseClient();
    await database.socialFeedEngagement.deleteMany({
      where: { postId: id, userId: actor.userId, type: 'favourite' },
    });
    return Response.json({ favourited: false });
  } catch {
    return Response.json({ error: 'Post could not be removed from your favourites.', code: 'FEED_UNAVAILABLE' }, { status: 503 });
  }
}
