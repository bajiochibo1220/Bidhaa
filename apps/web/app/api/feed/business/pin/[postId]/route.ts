import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../../_auth';

export async function POST(request: Request, context: { params: Promise<{ postId: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) {
    return Response.json({ error: 'Business authorization is required', code: 'FORBIDDEN' }, { status: 403 });
  }
  if (actor.role !== 'provider' && actor.role !== 'admin') return Response.json({ error: 'Business authorization is required', code: 'FORBIDDEN' }, { status: 403 });
  const { postId } = await context.params;
  if (!process.env.DATABASE_URL) return Response.json({ error: 'DATABASE_URL is required', code: 'FEED_DATABASE_UNCONFIGURED' }, { status: 503 });
  try {
    const database = createDatabaseClient();
    const post = await database.post.findUnique({ where: { id: postId } });
    if (!post) return Response.json({ error: 'Post not found', code: 'NOT_FOUND' }, { status: 404 });
    if (actor.role !== 'admin' && post.authorBusinessId !== actor.userId) {
      return Response.json({ error: 'You cannot pin this post', code: 'FORBIDDEN' }, { status: 403 });
    }
    const pinned = await database.post.update({ where: { id: postId }, data: { pinned: true } });
    return Response.json({ post: pinned, event: 'feed.business.post.pinned' });
  } catch {
    return Response.json({ error: 'Post could not be pinned', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}
