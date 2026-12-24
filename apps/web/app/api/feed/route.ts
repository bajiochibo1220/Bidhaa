import { createDatabaseClient } from '@bidhaalink/database';
import {
  decodeFeedCursor,
  encodeFeedCursor,
  filterSocialFeedByCategory,
  isCalmFeedBatchSize,
  normalizeFeedView,
  SOCIAL_REACTIONS,
} from '../../../../../domains/social-platform/src/feed/index.ts';
import { DEFAULT_CATEGORIES } from '../../../../../packages/shared-kernel/src/category-registry/index.ts';
import { resolveFeedActor } from './_auth';

type DatabaseClient = ReturnType<typeof createDatabaseClient>;
type FeedGlobal = typeof globalThis & { bidhaalinkFeedDatabase?: DatabaseClient };
const runtime = globalThis as FeedGlobal;

function getDatabaseClient(): DatabaseClient {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required');
  runtime.bidhaalinkFeedDatabase ??= createDatabaseClient();
  return runtime.bidhaalinkFeedDatabase;
}

function optionalDate(value: string | null): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function optionalNumber(value: string | null): number | undefined {
  if (value === null || value.trim() === '') return undefined;
  const number = Number(value);
  return Number.isFinite(number) ? number : undefined;
}

export async function GET(request: Request): Promise<Response> {
  let database: DatabaseClient;
  try { database = getDatabaseClient(); }
  catch { return Response.json({ error: 'Feed storage is not configured.', code: 'FEED_DATABASE_UNCONFIGURED' }, { status: 503 }); }

  const url = new URL(request.url);
  const limit = Number(url.searchParams.get('limit') ?? '10');
  if (!isCalmFeedBatchSize(limit)) return Response.json({ error: 'Feed limit must be an integer from 1 to 50.', code: 'VALIDATION' }, { status: 400 });
  const category = url.searchParams.get('category')?.trim() || 'all';
  const type = url.searchParams.get('type')?.trim() || 'all';
  const source = url.searchParams.get('source')?.trim() || 'all';
  const view = normalizeFeedView(url.searchParams.get('view') ?? undefined);
  const query = url.searchParams.get('query')?.trim().slice(0, 120) || '';
  const location = url.searchParams.get('location')?.trim().slice(0, 120) || '';
  const latitude = optionalNumber(url.searchParams.get('lat'));
  const longitude = optionalNumber(url.searchParams.get('lng'));
  if ((latitude !== undefined && (latitude < -90 || latitude > 90)) || (longitude !== undefined && (longitude < -180 || longitude > 180)) || ((latitude === undefined) !== (longitude === undefined))) {
    return Response.json({ error: 'Location coordinates are invalid.', code: 'VALIDATION' }, { status: 400 });
  }
  const minPriceInput = url.searchParams.get('minPrice');
  const maxPriceInput = url.searchParams.get('maxPrice');
  const minPrice = minPriceInput ? Number(minPriceInput) : undefined;
  const maxPrice = maxPriceInput ? Number(maxPriceInput) : undefined;
  const dateFrom = optionalDate(url.searchParams.get('dateFrom'));
  const actor = await resolveFeedActor(request);
  const actorId = actor?.userId ?? null;
  const rawCursor = url.searchParams.get('cursor');
  let cursor: { publishedAt: string; id: string } | undefined;
  try { cursor = rawCursor ? decodeFeedCursor(rawCursor) : undefined; }
  catch { return Response.json({ error: 'Feed cursor is invalid. Refresh to continue.', code: 'VALIDATION' }, { status: 400 }); }

  if (view === 'following' && !actorId) return Response.json({ posts: [], nextCursor: null, requiresLogin: true });
  if (view === 'nearby' && !location && (latitude === undefined || longitude === undefined)) return Response.json({ error: 'Choose a town or county or allow location to see nearby posts.', code: 'LOCATION_REQUIRED' }, { status: 400 });
  if (category !== 'all' && !DEFAULT_CATEGORIES.some((item) => item.slug === category)) return Response.json({ error: 'Choose a valid business category.', code: 'VALIDATION' }, { status: 400 });
  const validTypes = ['user-post', 'product', 'service', 'job', 'event', 'property', 'article', 'scholarship', 'course', 'produce', 'equipment', 'reel', 'live', 'story'];
  if (type !== 'all' && !validTypes.includes(type)) return Response.json({ error: 'Choose a valid content type.', code: 'VALIDATION' }, { status: 400 });
  if (source !== 'all' && !['users', 'businesses', 'verified'].includes(source)) return Response.json({ error: 'Choose a valid post source.', code: 'VALIDATION' }, { status: 400 });
  if ((minPriceInput && (!Number.isFinite(minPrice) || minPrice! < 0 || minPrice! > 10_000_000_000)) || (maxPriceInput && (!Number.isFinite(maxPrice) || maxPrice! < 0 || maxPrice! > 10_000_000_000)) || (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice)) return Response.json({ error: 'Enter a valid product price range.', code: 'VALIDATION' }, { status: 400 });

  try {
    const followedIds = view === 'following' && actorId
      ? (await database.socialFollow.findMany({ where: { followerId: actorId }, select: { followingId: true }, take: 500 })).map(({ followingId }) => followingId)
      : undefined;
    const and: Record<string, unknown>[] = [];
    if (actorId) {
      const [blocks, mutes, preferences] = await Promise.all([
        database.socialBlock.findMany({ where: { OR: [{ blockerId: actorId }, { blockedId: actorId }] }, select: { blockerId: true, blockedId: true }, take: 1000 }),
        database.socialMute.findMany({ where: { muterId: actorId }, select: { mutedId: true }, take: 1000 }),
        database.socialNotInterested.findMany({ where: { userId: actorId, undoUntil: { gt: new Date() } }, select: { postId: true }, take: 1000 }),
      ]);
      const hiddenAuthors = [...new Set([...blocks.map((item) => item.blockerId === actorId ? item.blockedId : item.blockerId), ...mutes.map((item) => item.mutedId)])];
      const hiddenPosts = preferences.map((item) => item.postId);
      if (hiddenAuthors.length) and.push({ authorId: { notIn: hiddenAuthors } });
      if (hiddenPosts.length) and.push({ id: { notIn: hiddenPosts } });
    }
    if (location) and.push({ OR: [{ landmark: { contains: location, mode: 'insensitive' } }, { locationLabel: { contains: location, mode: 'insensitive' } }] });
    if (query) {
      const matchingAuthors = await database.platformAccount.findMany({
        where: { OR: [{ username: { contains: query, mode: 'insensitive' } }, { fullName: { contains: query, mode: 'insensitive' } }] },
        select: { id: true },
        take: 100,
      });
      and.push({ OR: [
        { title: { contains: query, mode: 'insensitive' } },
        { body: { contains: query, mode: 'insensitive' } },
        { authorName: { contains: query, mode: 'insensitive' } },
        ...(matchingAuthors.length ? [{ authorId: { in: matchingAuthors.map(({ id }) => id) } }] : []),
      ] });
    }
    if (dateFrom) and.push({ createdAt: { gte: dateFrom } });
    if (minPrice !== undefined || maxPrice !== undefined) and.push({ cardType: 'product', price: { ...(minPrice !== undefined ? { gte: minPrice } : {}), ...(maxPrice !== undefined ? { lte: maxPrice } : {}) } });
    if (view === 'trending') and.push({ createdAt: { gte: new Date(Date.now() - 48 * 60 * 60_000) } });
    if (cursor) {
      const cursorDate = new Date(cursor.publishedAt);
      if (Number.isNaN(cursorDate.getTime())) return Response.json({ error: 'Feed cursor is invalid. Refresh to continue.', code: 'VALIDATION' }, { status: 400 });
      and.push({ OR: [{ createdAt: { lt: cursorDate } }, { createdAt: cursorDate, id: { lt: cursor.id } }] });
    }
    const typeMap: Record<string, string> = { 'user-post': 'user_post' };
    const where = {
      status: 'published' as const,
      visibility: 'public' as const,
      ...(category !== 'all' ? { category } : {}),
      ...(type !== 'all' ? { cardType: (typeMap[type] ?? type) as never } : {}),
      ...(source === 'businesses' ? { authorKind: 'business' as const } : {}),
      ...(source === 'users' ? { authorKind: 'user' as const } : {}),
      ...(source === 'verified' ? { authorVerified: true } : {}),
      ...(view === 'following' ? { authorId: { in: followedIds ?? [] } } : {}),
      ...(and.length ? { AND: and } : {}),
    };
    let rows = await database.socialFeedPost.findMany({
      where: { ...where, isDemo: false },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: view === 'trending' ? 200 : limit + 1,
      include: {
        _count: { select: { engagements: true, comments: true, saves: true, shares: true } },
        engagements: actorId ? { where: { userId: actorId }, select: { type: true } } : false,
        saves: actorId ? { where: { userId: actorId }, select: { id: true } } : false,
      },
    });
    if (view === 'nearby' && latitude !== undefined && longitude !== undefined) {
      const toRadians = (value: number) => value * Math.PI / 180;
      const distance = (row: (typeof rows)[number]) => {
        if (row.latitude === null || row.longitude === null) return Number.MAX_SAFE_INTEGER;
        const latitudeDelta = toRadians(row.latitude - latitude);
        const longitudeDelta = toRadians(row.longitude - longitude);
        const latitudeA = toRadians(latitude);
        const latitudeB = toRadians(row.latitude);
        const haversine = Math.sin(latitudeDelta / 2) ** 2
          + Math.cos(latitudeA) * Math.cos(latitudeB) * Math.sin(longitudeDelta / 2) ** 2;
        return 6371 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
      };
      rows = [...rows].sort((left, right) => distance(left) - distance(right));
    }
    if (view === 'trending' && rows.length > 0) {
      const trendingIds = rows.map((row) => row.id);
      const trendLikes = await database.socialFeedEngagement.groupBy({
        by: ['postId'],
        where: { postId: { in: trendingIds }, type: 'like' },
        _count: { _all: true },
      });
      const trendLikeMap = new Map(trendLikes.map((row) => [row.postId, row._count._all]));
      rows = [...rows].sort((left, right) => {
        const leftScore = (trendLikeMap.get(left.id) ?? 0) + left._count.comments + left._count.saves + left._count.shares;
        const rightScore = (trendLikeMap.get(right.id) ?? 0) + right._count.comments + right._count.saves + right._count.shares;
        return rightScore - leftScore || right.createdAt.getTime() - left.createdAt.getTime();
      });
    }
    const hasMore = rows.length > limit;
    const page = hasMore ? rows.slice(0, limit) : rows;
    const pageIds = page.map(({ id }) => id);
    const userAuthorIds = [...new Set(page.filter(({ authorKind }) => authorKind === 'user').map(({ authorId }) => authorId))];
    const [userAuthorNames, followedRows, likeCounts] = await Promise.all([
      userAuthorIds.length
        ? database.platformAccount.findMany({ where: { id: { in: userAuthorIds } }, select: { id: true, fullName: true, avatarUrl: true }, take: userAuthorIds.length })
        : Promise.resolve([]),
      actorId && page.length
        ? database.socialFollow.findMany({
          where: { followerId: actorId, followingId: { in: [...new Set(page.map(({ authorId }) => authorId))] } },
          select: { followingId: true },
        })
        : Promise.resolve([]),
      pageIds.length
        ? database.socialFeedEngagement.groupBy({ by: ['postId'], where: { postId: { in: pageIds }, type: { in: [...SOCIAL_REACTIONS] } }, _count: { _all: true } })
        : Promise.resolve([]),
    ]);
    const userAuthorNameById = new Map(userAuthorNames.map(({ id, fullName }) => [id, fullName.trim()]));
    const userAuthorAvatarById = new Map(userAuthorNames.map(({ id, avatarUrl }) => [id, avatarUrl]));
    const followedAuthorIds = new Set(followedRows.map(({ followingId }) => followingId));
    const likeCountByPost = new Map(likeCounts.map((row) => [row.postId, row._count._all]));
    const posts = filterSocialFeedByCategory(page.map((record) => ({
      id: record.id,
      authorId: record.authorId,
      authorKind: record.authorKind,
      authorName: record.authorKind === 'user' ? userAuthorNameById.get(record.authorId) || record.authorName : record.authorName,
      ...(record.authorKind === 'user' && userAuthorAvatarById.get(record.authorId) ? { authorAvatarUrl: userAuthorAvatarById.get(record.authorId)! } : {}),
      authorVerified: record.authorVerified,
      cardType: record.cardType,
      format: record.format,
      category: record.category,
      body: record.body,
      ...(record.title ? { title: record.title } : {}),
      ...(record.mediaUrl ? { mediaUrl: record.mediaUrl } : {}),
      mediaUrls: record.mediaUrls,
      ...(record.mediaAlt ? { mediaAlt: record.mediaAlt } : {}),
      ...(record.price !== null ? { price: Number(record.price), currency: record.currency } : {}),
      ...(record.eventAt ? { eventAt: record.eventAt.toISOString() } : {}),
      ...(record.businessId ? { businessId: record.businessId } : {}),
      ...(record.locationLabel ? { locationLabel: record.locationLabel } : {}),
      ...(record.landmark ? { landmark: record.landmark } : {}),
      ...(record.latitude !== null ? { latitude: record.latitude } : {}),
      ...(record.longitude !== null ? { longitude: record.longitude } : {}),
      visibility: record.visibility,
      status: record.status,
      createdAt: record.createdAt.toISOString(),
      updatedAt: record.updatedAt.toISOString(),
      isDemo: record.isDemo,
      allowComments: record.allowComments,
      allowShares: record.allowShares,
      allowSaves: record.allowSaves,
      counts: { likes: likeCountByPost.get(record.id) ?? 0, comments: record._count.comments, saves: record._count.saves, shares: record._count.shares },
      viewer: {
        reaction: actorId ? SOCIAL_REACTIONS.find((reaction) => record.engagements.some(({ type }) => type === reaction)) ?? null : null,
        liked: actorId ? record.engagements.some(({ type }) => type === 'like') : false,
        favourited: actorId ? record.engagements.some(({ type }) => type === 'favourite') : false,
        saved: actorId ? record.saves.length > 0 : false,
        following: actorId ? followedAuthorIds.has(record.authorId) : false,
        owns: actorId === record.authorId,
      },
    })), category);
    const last = page.at(-1);
    const nextCursor = hasMore && last ? encodeFeedCursor(last.createdAt.toISOString(), last.id) : null;
    return Response.json({ posts, nextCursor, view, ...(view === 'following' && followedIds?.length === 0 ? { emptyReason: 'follow_someone' } : {}) }, { headers: { 'cache-control': actorId ? 'private, no-store' : 'public, max-age=15, stale-while-revalidate=45' } });
  } catch {
    return Response.json({ error: 'Unable to load the public feed. Please retry.', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}

export async function POST(): Promise<Response> {
  return Response.json({ error: 'Sign in to create a post.', code: 'UNAUTHORIZED' }, { status: 401 });
}
