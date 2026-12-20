import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../_auth';

export async function POST(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  const reporterId = actor?.userId ?? 'anonymous';
  if (!actor) return Response.json({ error: 'Sign in to report this content.', code: 'UNAUTHORIZED' }, { status: 401 });
  let body: { reason?: unknown; postId?: unknown; userId?: unknown; notes?: unknown; anonymous?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (typeof body.reason !== 'string' || !['spam','harassment','misinformation','violence','nudity','hate','other'].includes(body.reason)) {
    return Response.json({ error: 'A valid report reason is required', code: 'VALIDATION' }, { status: 400 });
  }
  if ((!body.postId && !body.userId) || (body.postId !== undefined && (typeof body.postId !== 'string' || !body.postId.trim() || body.postId.length > 200)) || (body.userId !== undefined && (typeof body.userId !== 'string' || !body.userId.trim() || body.userId.length > 200)) || (body.notes !== undefined && (typeof body.notes !== 'string' || body.notes.length > 1000))) return Response.json({ error: 'Choose the post or account to report and keep details under 1,000 characters.', code: 'VALIDATION' }, { status: 400 });
  try {
    const database = createDatabaseClient();
    if (typeof body.postId === 'string' && !await database.socialFeedPost.findUnique({ where: { id: body.postId }, select: { id: true } })) return Response.json({ error: 'This post is no longer available to report.', code: 'NOT_FOUND' }, { status: 404 });
    if (typeof body.userId === 'string' && !await database.platformAccount.findUnique({ where: { id: body.userId }, select: { id: true } })) return Response.json({ error: 'This account could not be found.', code: 'NOT_FOUND' }, { status: 404 });
    const report = await database.socialReport.create({
      data: {
        id: crypto.randomUUID(),
        reporterId,
        reason: body.reason,
        ...(typeof body.postId === 'string' ? { postId: body.postId } : {}),
        ...(typeof body.userId === 'string' ? { userId: body.userId } : {}),
        ...(typeof body.notes === 'string' ? { notes: body.notes } : {}),
        anonymous: body.anonymous === true,
      },
    });
    return Response.json({ report, event: 'feed.report.created' }, { status: 201 });
  } catch { return Response.json({ error: 'Report could not be created', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}
