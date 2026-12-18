import { createDatabaseClient } from '@bidhaalink/database';

function authenticate(request: Request): { userId: string; role: string } | null {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  const role = request.headers.get('x-bidhaalink-role')?.trim();
  if (!userId || !['public', 'admin', 'provider'].includes(role ?? '')) return null;
  return { userId, role: role! };
}

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const { id } = await context.params;
  if (!process.env.DATABASE_URL) return Response.json({ error: 'DATABASE_URL is required', code: 'FEED_DATABASE_UNCONFIGURED' }, { status: 503 });
  try {
    const database = createDatabaseClient();
    const post = await database.post.findFirst({
      where: { id, status: { not: 'deleted' } },
      include: { engagements: true, comments: true, saves: true, shares: true, views: true, rankings: true },
    });
    if (!post) return Response.json({ error: 'Post not found', code: 'NOT_FOUND' }, { status: 404 });
    return Response.json({ post });
  } catch (error) {
    return Response.json({ error: 'Unable to load post', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = authenticate(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const { id } = await context.params;
  let body: { body?: unknown; title?: unknown; privacy?: unknown; status?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (!process.env.DATABASE_URL) return Response.json({ error: 'DATABASE_URL is required', code: 'FEED_DATABASE_UNCONFIGURED' }, { status: 503 });
  try {
    const database = createDatabaseClient();
    const existing = await database.post.findUnique({ where: { id } });
    if (!existing) return Response.json({ error: 'Post not found', code: 'NOT_FOUND' }, { status: 404 });
    if (existing.authorId !== actor.userId && existing.authorBusinessId !== actor.userId && actor.role !== 'admin') {
      return Response.json({ error: 'You cannot update this post', code: 'FORBIDDEN' }, { status: 403 });
    }
    const post = await database.post.update({
      where: { id },
      data: {
        ...(typeof body.body === 'string' ? { body: body.body } : {}),
        ...(typeof body.title === 'string' ? { title: body.title } : {}),
        ...(typeof body.privacy === 'string' ? { privacy: body.privacy } : {}),
        ...(body.status === 'draft' || body.status === 'published' ? { status: body.status } : {}),
      },
    });
    return Response.json({ post, event: 'feed.post.updated' });
  } catch (error) {
    return Response.json({ error: 'Post could not be updated', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = authenticate(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const { id } = await context.params;
  if (!process.env.DATABASE_URL) return Response.json({ error: 'DATABASE_URL is required', code: 'FEED_DATABASE_UNCONFIGURED' }, { status: 503 });
  try {
    const database = createDatabaseClient();
    const existing = await database.post.findUnique({ where: { id } });
    if (!existing) return Response.json({ error: 'Post not found', code: 'NOT_FOUND' }, { status: 404 });
    if (existing.authorId !== actor.userId && existing.authorBusinessId !== actor.userId && actor.role !== 'admin') {
      return Response.json({ error: 'You cannot delete this post', code: 'FORBIDDEN' }, { status: 403 });
    }
    await database.post.update({ where: { id }, data: { status: 'deleted' } });
    return Response.json({ event: 'feed.post.deleted', deleted: true });
  } catch (error) {
    return Response.json({ error: 'Post could not be deleted', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}
