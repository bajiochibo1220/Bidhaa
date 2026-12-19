import { createDatabaseClient } from '@bidhaalink/database';

function auth(request: Request): string | null {
  return request.headers.get('x-bidhaalink-user-id')?.trim() || null;
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const userId = auth(request);
  if (!userId) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const { id } = await context.params;
  try {
    const database = createDatabaseClient();
    const feedPost = await database.socialFeedPost.findFirst({ where: { id, status: 'published', visibility: 'public' }, select: { id: true } });
    if (feedPost) {
      const existingFeedLike = await database.socialFeedEngagement.findUnique({ where: { postId_userId_type: { postId: id, userId, type: 'like' } } });
      if (existingFeedLike) {
        await database.socialFeedEngagement.delete({ where: { id: existingFeedLike.id } });
        return Response.json({ liked: false, event: 'feed.post.unliked' });
      }
      await database.socialFeedEngagement.create({ data: { id: crypto.randomUUID(), postId: id, userId, type: 'like' } });
      return Response.json({ liked: true, event: 'feed.post.liked' }, { status: 201 });
    }
    const existing = await database.postEngagement.findUnique({ where: { postId_userId: { postId: id, userId } } });
    if (existing) {
      await database.postEngagement.delete({ where: { postId_userId: { postId: id, userId } } });
      return Response.json({ liked: false, event: 'feed.post.unliked' });
    }
    await database.postEngagement.create({ data: { id: crypto.randomUUID(), postId: id, userId, type: 'like' } });
    return Response.json({ liked: true, event: 'feed.post.liked' }, { status: 201 });
  } catch {
    return Response.json({ error: 'Like could not be updated', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}
