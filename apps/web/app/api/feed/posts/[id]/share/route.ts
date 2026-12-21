import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../../_auth';

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const userId = actor.userId;
  const { id } = await context.params;
  let body: { channel?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  const channel = typeof body.channel === 'string' ? body.channel : 'copy_link';
  if (!['feed','story','dm','whatsapp','sms','email','external','copy_link','facebook','twitter'].includes(channel)) {
    return Response.json({ error: 'Invalid share channel', code: 'VALIDATION' }, { status: 400 });
  }
  try {
    const database = createDatabaseClient();
    const feedPost = await database.socialFeedPost.findFirst({ where: { id, status: 'published', visibility: 'public' }, select: { id: true } });
    if (feedPost) {
      const controls = await database.socialFeedPost.findUnique({ where: { id }, select: { allowShares: true } });
      if (controls && !controls.allowShares) {
        return Response.json({ error: 'Sharing is turned off for this post.', code: 'SHARING_DISABLED' }, { status: 403 });
      }
      await database.socialFeedShare.create({ data: { id: crypto.randomUUID(), postId: id, userId, channel } });
      return Response.json({ shared: true, channel, event: 'feed.post.shared' }, { status: 201 });
    }
    await database.postShare.create({ data: { id: crypto.randomUUID(), postId: id, userId, channel } });
    return Response.json({ shared: true, channel, event: 'feed.post.shared' }, { status: 201 });
  } catch {
    return Response.json({ error: 'Share could not be recorded', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}
