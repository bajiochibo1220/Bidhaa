import { randomUUID } from 'node:crypto';
import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../../_auth';

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required.', code: 'UNAUTHORIZED' }, { status: 401 });

  const { id } = await context.params;
  if (!id || id.length > 200) return Response.json({ error: 'The comment is invalid.', code: 'VALIDATION' }, { status: 400 });

  try {
    const database = createDatabaseClient();
    const comment = await database.socialFeedComment.findFirst({
      where: { id, post: { status: 'published', visibility: 'public', isDemo: false } },
      select: { id: true },
    });
    if (!comment) return Response.json({ error: 'Comment not found.', code: 'NOT_FOUND' }, { status: 404 });

    const result = await database.$transaction(async (transaction) => {
      const current = await transaction.socialFeedCommentEngagement.findFirst({
        where: { commentId: id, userId: actor.userId, type: 'like' },
        select: { id: true },
      });
      if (current) {
        await transaction.socialFeedCommentEngagement.delete({ where: { id: current.id } });
      } else {
        await transaction.socialFeedCommentEngagement.create({
          data: { id: randomUUID(), commentId: id, userId: actor.userId, type: 'like' },
        });
      }
      const count = await transaction.socialFeedCommentEngagement.count({ where: { commentId: id, type: 'like' } });
      return { liked: !current, count };
    }, { isolationLevel: 'Serializable' });

    return Response.json({ ...result, event: result.liked ? 'feed.comment.liked' : 'feed.comment.unliked' }, { headers: { 'cache-control': 'private, no-store' } });
  } catch {
    return Response.json({ error: 'Comment like could not be updated.', code: 'FEED_UNAVAILABLE' }, { status: 503 });
  }
}
