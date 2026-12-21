import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../_auth';
import { ensureFeedSaveCollections, normalizeFeedSaveCollectionName } from '../_save-collections';

export async function GET(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Sign in to view your saved collections.', code: 'UNAUTHORIZED' }, { status: 401 });

  try {
    const database = createDatabaseClient();
    const collections = await ensureFeedSaveCollections(database, actor.userId);
    return Response.json({ collections }, { headers: { 'cache-control': 'private, no-store' } });
  } catch {
    return Response.json({ error: 'Your saved collections could not be loaded. Please retry.', code: 'FEED_UNAVAILABLE' }, { status: 503 });
  }
}

export async function POST(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Sign in to create a saved collection.', code: 'UNAUTHORIZED' }, { status: 401 });

  let body: { name?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 });
  }
  if (typeof body.name !== 'string') return Response.json({ error: 'Collection name is required.', code: 'VALIDATION' }, { status: 400 });

  let name: string;
  try {
    name = normalizeFeedSaveCollectionName(body.name);
  } catch (cause) {
    return Response.json({ error: cause instanceof Error ? cause.message : 'Collection name is invalid.', code: 'VALIDATION' }, { status: 400 });
  }

  try {
    const database = createDatabaseClient();
    await ensureFeedSaveCollections(database, actor.userId);
    const existing = await database.socialFeedSaveCollection.findFirst({
      where: { userId: actor.userId, name: { equals: name, mode: 'insensitive' } },
      select: { id: true },
    });
    if (existing) return Response.json({ error: 'A collection with that name already exists.', code: 'COLLECTION_EXISTS' }, { status: 409 });

    const collection = await database.socialFeedSaveCollection.create({
      data: { id: crypto.randomUUID(), userId: actor.userId, name },
      select: { id: true, name: true, isDefault: true },
    });
    return Response.json({ collection }, { status: 201, headers: { 'cache-control': 'private, no-store' } });
  } catch (cause) {
    if (typeof cause === 'object' && cause !== null && 'code' in cause && cause.code === 'P2002') {
      return Response.json({ error: 'A collection with that name already exists.', code: 'COLLECTION_EXISTS' }, { status: 409 });
    }
    return Response.json({ error: 'Your collection could not be created. Please retry.', code: 'FEED_UNAVAILABLE' }, { status: 503 });
  }
}
