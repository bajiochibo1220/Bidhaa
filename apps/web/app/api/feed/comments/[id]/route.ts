import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../_auth';

const publicPost = { status: 'published', visibility: 'public', isDemo: false } as const;

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required.', code: 'UNAUTHORIZED' }, { status: 401 });

  const { id } = await context.params;
  if (!id || id.length > 200) return Response.json({ error: 'The comment is invalid.', code: 'VALIDATION' }, { status: 400 });

  let body: { content?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Request body must be valid JSON.', code: 'VALIDATION' }, { status: 400 });
  }
  if (typeof body.content !== 'string' || !body.content.trim() || body.content.length > 2000) {
    return Response.json({ error: 'Write a comment of up to 2,000 characters.', code: 'VALIDATION' }, { status: 400 });
  }
  const content = body.content.trim();

  try {
    const database = createDatabaseClient();
    const result = await database.$transaction(async (transaction) => {
      const existing = await transaction.socialFeedComment.findFirst({
        where: { id, post: publicPost },
        select: { id: true, userId: true, deletedAt: true },
      });
      if (!existing || existing.deletedAt) return { status: 404 as const };
      if (existing.userId !== actor.userId) return { status: 403 as const };

      const comment = await transaction.socialFeedComment.update({
        where: { id },
        data: { content },
        select: { id: true, content: true, updatedAt: true },
      });
      return { status: 200 as const, comment };
    }, { isolationLevel: 'Serializable' });

    if (result.status === 404) return Response.json({ error: 'Comment not found.', code: 'NOT_FOUND' }, { status: 404 });
    if (result.status === 403) return Response.json({ error: 'You cannot edit this comment.', code: 'FORBIDDEN' }, { status: 403 });
    return Response.json({ comment: result.comment, event: 'feed.comment.updated' }, { headers: { 'cache-control': 'private, no-store' } });
  } catch {
    return Response.json({ error: 'Comment could not be updated.', code: 'FEED_UNAVAILABLE' }, { status: 503 });
  }
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required.', code: 'UNAUTHORIZED' }, { status: 401 });

  const { id } = await context.params;
  if (!id || id.length > 200) return Response.json({ error: 'The comment is invalid.', code: 'VALIDATION' }, { status: 400 });

  try {
    const database = createDatabaseClient();
    const result = await database.$transaction(async (transaction) => {
      const existing = await transaction.socialFeedComment.findFirst({
        where: { id, post: publicPost },
        select: { id: true, userId: true, deletedAt: true },
      });
      if (!existing || existing.deletedAt) return { status: 404 as const };
      if (existing.userId !== actor.userId) return { status: 403 as const };

      const deletedAt = new Date();
      await transaction.socialFeedCommentEngagement.deleteMany({ where: { commentId: id } });
      await transaction.socialFeedComment.update({
        where: { id },
        data: { content: '', mediaUrls: [], deletedAt },
        select: { id: true },
      });
      return { status: 200 as const, deletedAt };
    }, { isolationLevel: 'Serializable' });

    if (result.status === 404) return Response.json({ error: 'Comment not found.', code: 'NOT_FOUND' }, { status: 404 });
    if (result.status === 403) return Response.json({ error: 'You cannot delete this comment.', code: 'FORBIDDEN' }, { status: 403 });
    return Response.json({ deleted: true, deletedAt: result.deletedAt, event: 'feed.comment.deleted' }, { headers: { 'cache-control': 'private, no-store' } });
  } catch {
    return Response.json({ error: 'Comment could not be deleted.', code: 'FEED_UNAVAILABLE' }, { status: 503 });
  }
}
