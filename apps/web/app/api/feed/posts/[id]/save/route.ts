import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../../_auth';
import { ensureFeedSaveCollections } from '../../../_save-collections';

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const userId = actor.userId;
  const { id } = await context.params;
  const rawBody = await request.text();
  let collectionIds: string[] = [];
  if (rawBody.trim()) {
    let body: unknown;
    try { body = JSON.parse(rawBody); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
    if (typeof body !== 'object' || body === null || Array.isArray(body)) return Response.json({ error: 'Request body must be an object.', code: 'VALIDATION' }, { status: 400 });
    const requestedIds = (body as { collectionIds?: unknown }).collectionIds;
    if (requestedIds !== undefined) {
      if (!Array.isArray(requestedIds) || requestedIds.length > 20 || requestedIds.some((collectionId) => typeof collectionId !== 'string' || !collectionId.trim() || collectionId.length > 200) || new Set(requestedIds).size !== requestedIds.length) {
        return Response.json({ error: 'Choose up to 20 unique saved collections.', code: 'VALIDATION' }, { status: 400 });
      }
      collectionIds = requestedIds;
    }
  }
  try {
    const database = createDatabaseClient();
    const feedPost = await database.socialFeedPost.findFirst({ where: { id, status: 'published', visibility: 'public', isDemo: false }, select: { id: true, allowSaves: true } });
    if (feedPost) {
      if (!feedPost.allowSaves) {
        return Response.json({ error: 'Saving is turned off for this post.', code: 'SAVES_DISABLED' }, { status: 403 });
      }
      const collections = await ensureFeedSaveCollections(database, userId);
      const allCollection = collections.find(({ name, isDefault }) => isDefault && name === 'All');
      if (!allCollection) return Response.json({ error: 'Default saved collections are unavailable.', code: 'FEED_UNAVAILABLE' }, { status: 503 });
      const membershipIds = [...new Set([allCollection.id, ...collectionIds])];
      const ownedCollections = await database.socialFeedSaveCollection.findMany({
        where: { userId, id: { in: membershipIds } },
        select: { id: true },
      });
      if (ownedCollections.length !== membershipIds.length) {
        return Response.json({ error: 'One or more selected collections are unavailable.', code: 'VALIDATION' }, { status: 400 });
      }
      await database.$transaction(async (transaction) => {
        const save = await transaction.socialFeedSave.upsert({
          where: { postId_userId: { postId: id, userId } },
          create: { id: crypto.randomUUID(), postId: id, userId },
          update: {},
        });
        await transaction.socialFeedSaveCollectionItem.deleteMany({ where: { saveId: save.id } });
        await transaction.socialFeedSaveCollectionItem.createMany({
          data: membershipIds.map((collectionId) => ({ id: crypto.randomUUID(), saveId: save.id, collectionId })),
        });
      });
      return Response.json({ saved: true, collectionIds: membershipIds, event: 'feed.post.saved' }, { status: 201 });
    }
    if (collectionIds.length > 0) {
      return Response.json({ error: 'Post not found.', code: 'NOT_FOUND' }, { status: 404 });
    }
    await database.postSave.upsert({
      where: { postId_userId_collection: { postId: id, userId, collection: 'default' } },
      create: { id: crypto.randomUUID(), postId: id, userId, collection: 'default' },
      update: {},
    });
    return Response.json({ saved: true, event: 'feed.post.saved' }, { status: 201 });
  } catch { return Response.json({ error: 'Post could not be saved', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}

export async function GET(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const { id } = await context.params;
  try {
    const database = createDatabaseClient();
    const post = await database.socialFeedPost.findFirst({
      where: { id, status: 'published', visibility: 'public', isDemo: false },
      select: { id: true, allowSaves: true },
    });
    if (!post) return Response.json({ error: 'Post not found.', code: 'NOT_FOUND' }, { status: 404 });
    if (!post.allowSaves) return Response.json({ error: 'Saving is turned off for this post.', code: 'SAVES_DISABLED' }, { status: 403 });

    const collections = await ensureFeedSaveCollections(database, actor.userId);
    const allCollection = collections.find(({ name, isDefault }) => isDefault && name === 'All');
    if (!allCollection) return Response.json({ error: 'Default saved collections are unavailable.', code: 'FEED_UNAVAILABLE' }, { status: 503 });
    const save = await database.socialFeedSave.findUnique({
      where: { postId_userId: { postId: id, userId: actor.userId } },
      select: { collections: { select: { collectionId: true } } },
    });
    const selectedIds = save?.collections.map(({ collectionId }) => collectionId) ?? [];
    return Response.json({
      saved: Boolean(save),
      collections,
      collectionIds: save ? selectedIds.length ? selectedIds : [allCollection.id] : [allCollection.id],
    }, { headers: { 'cache-control': 'private, no-store' } });
  } catch {
    return Response.json({ error: 'Saved collection choices could not be loaded. Please retry.', code: 'FEED_UNAVAILABLE' }, { status: 503 });
  }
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
