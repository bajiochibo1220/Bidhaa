import { createDatabaseClient } from '@bidhaalink/database';
import { DEFAULT_CATEGORIES } from '../../../../../../packages/shared-kernel/src/category-registry/index.ts';
import { resolveFeedActor } from '../_auth';

export async function GET(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Sign in to view your favourites.', code: 'UNAUTHORIZED' }, { status: 401 });

  try {
    const database = createDatabaseClient();
    const records = await database.socialFeedEngagement.findMany({
      where: {
        userId: actor.userId,
        type: 'favourite',
        post: { is: { isDemo: false, status: 'published', visibility: 'public' } },
      },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      select: {
        id: true,
        createdAt: true,
        post: {
          select: {
            id: true,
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

    return Response.json({
      favourites: records.map(({ id, createdAt, post }) => ({
        id,
        savedAt: createdAt.toISOString(),
        post: {
          ...post,
          categoryName: DEFAULT_CATEGORIES.find((category) => category.slug === post.category)?.name ?? 'Other',
          price: post.price === null ? null : Number(post.price),
          createdAt: post.createdAt.toISOString(),
        },
      })),
    }, { headers: { 'cache-control': 'private, no-store' } });
  } catch {
    return Response.json({ error: 'Your favourites could not be loaded. Please retry.', code: 'FAVOURITES_UNAVAILABLE' }, { status: 503 });
  }
}
