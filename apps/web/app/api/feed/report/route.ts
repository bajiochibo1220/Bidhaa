import { createDatabaseClient } from '@bidhaalink/database';

export async function POST(request: Request): Promise<Response> {
  const reporterId = request.headers.get('x-bidhaalink-user-id')?.trim() || 'anonymous';
  let body: { reason?: unknown; postId?: unknown; userId?: unknown; notes?: unknown; anonymous?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (typeof body.reason !== 'string' || !['spam','harassment','misinformation','violence','nudity','hate','other'].includes(body.reason)) {
    return Response.json({ error: 'A valid report reason is required', code: 'VALIDATION' }, { status: 400 });
  }
  try {
    const database = createDatabaseClient();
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
