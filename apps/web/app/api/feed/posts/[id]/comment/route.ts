import { createDatabaseClient } from '@bidhaalink/database';

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  if (!userId) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const { id } = await context.params;
  let body: { content?: unknown; parentCommentId?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (typeof body.content !== 'string' || !body.content.trim()) return Response.json({ error: 'Comment content is required', code: 'VALIDATION' }, { status: 400 });
  try {
    const database = createDatabaseClient();
    const post = await database.post.findUnique({ where: { id } });
    if (!post) return Response.json({ error: 'Post not found', code: 'NOT_FOUND' }, { status: 404 });
    const comment = await database.postComment.create({
      data: {
        id: crypto.randomUUID(),
        postId: id,
        userId,
        content: body.content,
        ...(typeof body.parentCommentId === 'string' ? { parentCommentId: body.parentCommentId } : {}),
      },
    });
    return Response.json({ comment, event: 'feed.post.commented' }, { status: 201 });
  } catch {
    return Response.json({ error: 'Comment could not be created', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}
