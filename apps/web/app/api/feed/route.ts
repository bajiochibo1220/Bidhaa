import { createDatabaseClient } from '@bidhaalink/database';
import {
  filterSocialFeedByCategory,
  isCalmFeedBatchSize,
  normalizeFeedView,
} from '../../../../../domains/social-platform/src/feed/index.ts';

type DatabaseClient = ReturnType<typeof createDatabaseClient>;
type FeedGlobal = typeof globalThis & { bidhaalinkFeedDatabase?: DatabaseClient };
const runtime = globalThis as FeedGlobal;

function getDatabaseClient(): DatabaseClient {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is required');
  }
  runtime.bidhaalinkFeedDatabase ??= createDatabaseClient();
  return runtime.bidhaalinkFeedDatabase;
}

export async function GET(request: Request): Promise<Response> {
  let database: DatabaseClient;
  try {
    database = getDatabaseClient();
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : 'Feed database unavailable', code: 'FEED_DATABASE_UNCONFIGURED' },
      { status: 503 },
    );
  }

  const url = new URL(request.url);
  const requestedLimit = Number(url.searchParams.get('limit') ?? '20');
  if (!isCalmFeedBatchSize(requestedLimit)) {
    return Response.json(
      { error: 'Feed limit must be an integer from 1 to 50', code: 'VALIDATION' },
      { status: 400 },
    );
  }
  const limit = requestedLimit;
  const cursor = url.searchParams.get('cursor');
  const category = url.searchParams.get('category')?.trim() || 'all';
  const type = url.searchParams.get('type')?.trim() || 'all';
  const source = url.searchParams.get('source')?.trim() || 'all';
  const location = url.searchParams.get('location')?.trim();
  const dateFrom = url.searchParams.get('dateFrom')?.trim();
  const query = url.searchParams.get('query')?.trim();
  const view = normalizeFeedView(url.searchParams.get('view') ?? undefined);
  if (view === 'nearby' && (!url.searchParams.get('lat') || !url.searchParams.get('lng'))) {
    return Response.json(
      { error: 'Nearby feed requires latitude and longitude', code: 'LOCATION_REQUIRED' },
      { status: 400 },
    );
  }
  let cardTypeFilter:
    | 'user_post'
    | 'product'
    | 'service'
    | 'job'
    | 'event'
    | 'property'
    | 'article'
    | 'scholarship'
    | 'course'
    | 'produce'
    | 'equipment'
    | 'reel'
    | 'live'
    | 'story'
    | undefined;
  if (type === 'user-post') cardTypeFilter = 'user_post';
  else if (type === 'product') cardTypeFilter = 'product';
  else if (type === 'service') cardTypeFilter = 'service';
  else if (type === 'job') cardTypeFilter = 'job';
  else if (type === 'event') cardTypeFilter = 'event';
  else if (type === 'property') cardTypeFilter = 'property';
  else if (type === 'article') cardTypeFilter = 'article';
  else if (type === 'scholarship') cardTypeFilter = 'scholarship';
  else if (type === 'course') cardTypeFilter = 'course';
  else if (type === 'produce') cardTypeFilter = 'produce';
  else if (type === 'equipment') cardTypeFilter = 'equipment';
  else if (type === 'reel') cardTypeFilter = 'reel';
  else if (type === 'live') cardTypeFilter = 'live';
  else if (type === 'story') cardTypeFilter = 'story';

  try {
    const records = await database.socialFeedPost.findMany({
      where: {
        status: 'published',
        visibility: 'public',
        ...(category !== 'all' ? { category } : {}),
        ...(cardTypeFilter ? { cardType: cardTypeFilter } : {}),
        ...(source === 'businesses' ? { authorKind: 'business' } : {}),
        ...(source === 'users' ? { authorKind: 'user' } : {}),
        ...(source === 'verified' ? { authorVerified: true } : {}),
        ...(location ? { OR: [{ landmark: { contains: location, mode: 'insensitive' } }, { locationLabel: { contains: location, mode: 'insensitive' } }] } : {}),
        ...(dateFrom ? { createdAt: { gte: new Date(dateFrom) } } : {}),
        ...(query ? { OR: [{ title: { contains: query, mode: 'insensitive' } }, { body: { contains: query, mode: 'insensitive' } }, { authorName: { contains: query, mode: 'insensitive' } }] } : {}),
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    });

    const publicPosts = filterSocialFeedByCategory(records.map((record) => ({
      id: record.id,
      authorId: record.authorId,
      authorKind: record.authorKind,
      authorName: record.authorName,
      authorVerified: record.authorVerified,
      cardType: record.cardType,
      format: record.format,
      category: record.category,
      body: record.body,
      ...(record.title ? { title: record.title } : {}),
      ...(record.mediaUrl ? { mediaUrl: record.mediaUrl } : {}),
      ...(record.mediaAlt ? { mediaAlt: record.mediaAlt } : {}),
      ...(record.locationLabel ? { locationLabel: record.locationLabel } : {}),
      ...(record.landmark ? { landmark: record.landmark } : {}),
      visibility: record.visibility,
      status: record.status,
      createdAt: record.createdAt.toISOString(),
      updatedAt: record.updatedAt.toISOString(),
    })), category);

    const nextCursor = publicPosts.length === limit ? publicPosts[publicPosts.length - 1]?.id : undefined;
    return Response.json({
      posts: publicPosts,
      ...(nextCursor ? { nextCursor } : {}),
    });
  } catch (error) {
    return Response.json(
      { error: 'Unable to load the public feed', code: 'FEED_UNAVAILABLE', detail: error instanceof Error ? error.message : undefined },
      { status: 500 },
    );
  }
}

export async function POST(): Promise<Response> {
  return Response.json(
    { error: 'Trusted author authentication is not configured', code: 'AUTH_UNCONFIGURED' },
    { status: 503 },
  );
}
