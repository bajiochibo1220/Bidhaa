import { createDatabaseClient } from '@bidhaalink/database';
import { resolveAdminActor } from '../_auth';

export async function GET(request: Request): Promise<Response> {
  if (!await resolveAdminActor(request)) return Response.json({ error: 'Administrator access is required.' }, { status: 403 });
  try {
    const database = createDatabaseClient();
    const reports = await database.socialReport.findMany({
      where: { status: 'queued' }, orderBy: { createdAt: 'asc' }, take: 100,
      select: { id: true, reporterId: true, postId: true, userId: true, commentId: true, reason: true, notes: true, anonymous: true, status: true, createdAt: true },
    });
    const postIds = [...new Set(reports.map((report) => report.postId).filter((id): id is string => Boolean(id)))];
    const commentIds = [...new Set(reports.map((report) => report.commentId).filter((id): id is string => Boolean(id)))];
    const posts = postIds.length ? await database.post.findMany({ where: { id: { in: postIds } }, select: { id: true, title: true, body: true, status: true, authorId: true, authorBusinessId: true } }) : [];
    const comments = commentIds.length ? await database.socialFeedComment.findMany({
      where: { id: { in: commentIds } },
      select: { id: true, content: true, deletedAt: true, post: { select: { id: true, title: true, body: true } } },
    }) : [];
    const postById = new Map(posts.map((post) => [post.id, post]));
    const commentById = new Map(comments.map((comment) => [comment.id, comment]));
    return Response.json({ reports: reports.map((report) => ({
      ...report,
      post: report.postId ? postById.get(report.postId) ?? null : null,
      comment: report.commentId ? commentById.get(report.commentId) ?? null : null,
    })) });
  } catch { return Response.json({ error: 'Moderation queue could not be loaded.' }, { status: 503 }); }
}

export async function PATCH(request: Request): Promise<Response> {
  const actor = await resolveAdminActor(request);
  const actorId = actor?.userId;
  if (!actorId) return Response.json({ error: 'Administrator access is required.' }, { status: 403 });
  let body: { id?: unknown; decision?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON.' }, { status: 400 }); }
  if (typeof body.id !== 'string' || !['dismissed', 'content_removed', 'account_actioned'].includes(String(body.decision))) return Response.json({ error: 'Choose a report and a valid moderation decision.' }, { status: 400 });
  try {
    const database = createDatabaseClient();
    const result = await database.$transaction(async (transaction) => {
      const report = await transaction.socialReport.findUnique({ where: { id: body.id as string } });
      if (!report || report.status !== 'queued') return null;
      const status = body.decision as string;
      if (status === 'content_removed' && report.postId) {
        await transaction.post.updateMany({ where: { id: report.postId, status: 'published' }, data: { status: 'removed' } });
      }
      if (status === 'content_removed' && report.commentId) {
        await transaction.socialFeedComment.updateMany({
          where: { id: report.commentId, deletedAt: null },
          data: { content: '', mediaUrls: [], deletedAt: new Date() },
        });
        await transaction.socialFeedCommentEngagement.deleteMany({ where: { commentId: report.commentId } });
      }
      await transaction.socialReport.update({ where: { id: report.id }, data: { status } });
      await transaction.auditLog.create({ data: { id: crypto.randomUUID(), actorId, actorType: 'admin', action: `social.report.${status}`, entityType: 'SocialReport', entityId: report.id, category: 'social', changes: { status }, metadata: { reason: report.reason, postId: report.postId, commentId: report.commentId } } });
      return { id: report.id, status };
    });
    if (!result) return Response.json({ error: 'This report has already been reviewed.' }, { status: 409 });
    return Response.json({ report: result });
  } catch { return Response.json({ error: 'Moderation decision could not be saved.' }, { status: 503 }); }
}
