import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../../_auth';

export async function POST(request: Request, context: { params: Promise<{ postId: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor || (actor.role !== 'provider' && actor.role !== 'admin')) return Response.json({ error: 'Business authorization is required', code: 'FORBIDDEN' }, { status: 403 });
  const { postId } = await context.params;
  if (!process.env.DATABASE_URL) return Response.json({ error: 'DATABASE_URL is required', code: 'FEED_DATABASE_UNCONFIGURED' }, { status: 503 });
  try {
    const database = createDatabaseClient();
    const post = await database.post.findUnique({ where: { id: postId } });
    if (!post) return Response.json({ error: 'Post not found', code: 'NOT_FOUND' }, { status: 404 });
    return Response.json({
      error: 'Paid boost requires an approved payment provider and package',
      code: 'BOOST_UNCONFIGURED',
      postId,
    }, { status: 503 });
  } catch {
    return Response.json({ error: 'Boost could not be evaluated', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}
