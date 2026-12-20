import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../../_auth';
export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const userId = actor.userId;
  const { id } = await context.params;
  try {
    const database = createDatabaseClient();
    const feedPost = await database.socialFeedPost.findFirst({ where: { id, status: 'published', visibility: 'public' }, select: { id: true } });
    if (feedPost) {
      const controls = await database.socialFeedPost.findUnique({ where: { id }, select: { allowSaves: true } });
      if (controls && !controls.allowSaves) {
        return Response.json({ error: 'Saving is turned off for this post.', code: 'SAVES_DISABLED' }, { status: 403 });
      }
      await database.socialFeedSave.upsert({ where: { postId_userId: { postId: id, userId } }, create: { id: crypto.randomUUID(), postId: id, userId }, update: {} });
      return Response.json({ saved: true, event: 'feed.post.saved' }, { status: 201 });
    }
    await database.postSave.upsert({
      where: { postId_userId_collection: { postId: id, userId, collection: 'default' } },
      create: { id: crypto.randomUUID(), postId: id, userId, collection: 'default' },
      update: {},
    });
    return Response.json({ saved: true, event: 'feed.post.saved' }, { status: 201 });
  } catch { return Response.json({ error: 'Post could not be saved', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}
export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const userId = actor.userId;
  const { id } = await context.params;
  try {
    const database = createDatabaseClient();
    const feedPost = await database.socialFeedPost.findFirst({ where: { id }, select: { id: true } });
    if (feedPost) {
      await database.socialFeedSave.deleteMany({ where: { postId: id, userId } });
      return Response.json({ saved: false, event: 'feed.post.unsaved' });
    }
    await database.postSave.deleteMany({ where: { postId: id, userId } });
    return Response.json({ saved: false, event: 'feed.post.unsaved' });
  } catch { return Response.json({ error: 'Post could not be unsaved', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}
