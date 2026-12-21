import { createDatabaseClient } from '@bidhaalink/database';
import { DEFAULT_CATEGORIES } from '../../../../../../packages/shared-kernel/src/category-registry/index.ts';
import { decodeFeedCursor, encodeFeedCursor } from '../../../../../../domains/social-platform/src/feed/index.ts';
import { ensureFeedSaveCollections } from '../_save-collections';
import { resolveFeedActor } from '../_auth';

const SAVED_PAGE_SIZE = 30;

export async function GET(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Sign in to view saved posts.', code: 'UNAUTHORIZED' }, { status: 401 });

  const url = new URL(request.url);
  const requestedCollectionId = url.searchParams.get('collectionId');
  const cursor = url.searchParams.get('cursor');
  if (requestedCollectionId && requestedCollectionId.length > 200) {
    return Response.json({ error: 'Collection selection is invalid.', code: 'VALIDATION' }, { status: 400 });
  }

  let cursorParts: ReturnType<typeof decodeFeedCursor> | null = null;
  if (cursor) {
    try {
      cursorParts = decodeFeedCursor(cursor);
      if (Number.isNaN(new Date(cursorParts.publishedAt).getTime())) throw new TypeError('Invalid cursor timestamp');
    } catch {
      return Response.json({ error: 'Saved posts cursor is invalid. Refresh to continue.', code: 'VALIDATION' }, { status: 400 });
    }
  }

  try {
    const database = createDatabaseClient();
    const collections = await ensureFeedSaveCollections(database, actor.userId);
    const collection = requestedCollectionId
      ? collections.find(({ id }) => id === requestedCollectionId)
      : collections.find(({ name, isDefault }) => isDefault && name === 'All');
    if (!collection) return Response.json({ error: 'Saved collection was not found.', code: 'NOT_FOUND' }, { status: 404 });

    const rows = await database.socialFeedSave.findMany({
      where: {
        userId: actor.userId,
        collections: { some: { collectionId: collection.id } },
        post: { is: { isDemo: false, status: 'published', visibility: 'public' } },
        ...(cursorParts ? {
          OR: [
            { createdAt: { lt: new Date(cursorParts.publishedAt) } },
            { createdAt: new Date(cursorParts.publishedAt), id: { lt: cursorParts.id } },
          ],
        } : {}),
      },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: SAVED_PAGE_SIZE + 1,
      select: {
        id: true,
        createdAt: true,
        post: {
          select: {
            id: true,
            authorId: true,
            authorName: true,
            authorVerified: true,
            category: true,
            title: true,
            body: true,
            price: true,
            currency: true,
            createdAt: true,
          },
        },
      },
    });

    const hasMore = rows.length > SAVED_PAGE_SIZE;
    const page = hasMore ? rows.slice(0, SAVED_PAGE_SIZE) : rows;
    const last = page.at(-1);
    const items = page.map(({ id, createdAt, post }) => ({
      id,
      savedAt: createdAt.toISOString(),
      post: {
        ...post,
        categoryName: DEFAULT_CATEGORIES.find((category) => category.slug === post.category)?.name ?? 'Other',
        price: post.price === null ? null : Number(post.price),
        createdAt: post.createdAt.toISOString(),
      },
    }));

    return Response.json({
      collection,
      items,
      nextCursor: hasMore && last ? encodeFeedCursor(last.createdAt.toISOString(), last.id) : null,
    }, { headers: { 'cache-control': 'private, no-store' } });
  } catch {
    return Response.json({ error: 'Your saved posts could not be loaded. Please retry.', code: 'FEED_UNAVAILABLE' }, { status: 503 });
  }
}
