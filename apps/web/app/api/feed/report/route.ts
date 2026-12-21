import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../_auth';

export async function POST(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Sign in to report this content.', code: 'UNAUTHORIZED' }, { status: 401 });
  let body: { reason?: unknown; postId?: unknown; userId?: unknown; commentId?: unknown; notes?: unknown; anonymous?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (typeof body.reason !== 'string' || !['spam','harassment','misinformation','violence','nudity','hate','other'].includes(body.reason)) {
    return Response.json({ error: 'A valid report reason is required', code: 'VALIDATION' }, { status: 400 });
  }
  if ((!body.postId && !body.userId && !body.commentId)
    || (body.postId !== undefined && (typeof body.postId !== 'string' || !body.postId.trim() || body.postId.length > 200))
    || (body.userId !== undefined && (typeof body.userId !== 'string' || !body.userId.trim() || body.userId.length > 200))
    || (body.commentId !== undefined && (typeof body.commentId !== 'string' || !body.commentId.trim() || body.commentId.length > 200 || body.postId !== undefined || body.userId !== undefined))
    || (body.notes !== undefined && (typeof body.notes !== 'string' || body.notes.length > 1000))) {
    return Response.json({ error: 'Choose one comment, post, or account to report and keep details under 1,000 characters.', code: 'VALIDATION' }, { status: 400 });
  }
  try {
    const database = createDatabaseClient();
    if (typeof body.postId === 'string' && !await database.socialFeedPost.findUnique({ where: { id: body.postId }, select: { id: true } })) return Response.json({ error: 'This post is no longer available to report.', code: 'NOT_FOUND' }, { status: 404 });
    if (typeof body.userId === 'string' && !await database.platformAccount.findUnique({ where: { id: body.userId }, select: { id: true } })) return Response.json({ error: 'This account could not be found.', code: 'NOT_FOUND' }, { status: 404 });
    if (typeof body.commentId === 'string') {
      const comment = await database.socialFeedComment.findFirst({
        where: { id: body.commentId, deletedAt: null, post: { status: 'published', visibility: 'public', isDemo: false } },
        select: { userId: true },
      });
      if (!comment) return Response.json({ error: 'This comment is no longer available to report.', code: 'NOT_FOUND' }, { status: 404 });
      if (comment.userId === actor.userId) return Response.json({ error: 'You cannot report your own comment.', code: 'SELF_REPORT' }, { status: 403 });
    }
    const report = await database.socialReport.create({
      data: {
        id: crypto.randomUUID(),
        reporterId: actor.userId,
        reason: body.reason,
        ...(typeof body.postId === 'string' ? { postId: body.postId } : {}),
        ...(typeof body.userId === 'string' ? { userId: body.userId } : {}),
        ...(typeof body.commentId === 'string' ? { commentId: body.commentId } : {}),
        ...(typeof body.notes === 'string' ? { notes: body.notes } : {}),
        anonymous: body.anonymous === true,
      },
    });
    return Response.json({ report, event: 'feed.report.created' }, { status: 201 });
  } catch { return Response.json({ error: 'Report could not be created', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}
