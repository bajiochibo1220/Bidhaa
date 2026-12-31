import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../../../feed/_auth';

type Connection = {
  id: string;
  name: string;
  username: string | null;
  avatarUrl: string | null;
  type: 'person' | 'business';
  category?: string;
  viewerFollowing?: boolean;
};

export async function GET(request: Request, context: { params: Promise<{ username: string }> }): Promise<Response> {
  const { username } = await context.params;
  const url = new URL(request.url);
  const type = url.searchParams.get('type');
  const cursor = url.searchParams.get('cursor');
  if (!['followers', 'following', 'mutual_followers', 'mutual_following'].includes(type ?? '')) return Response.json({ error: 'Choose a valid connection list.' }, { status: 400 });
  const isMutual = type === 'mutual_followers' || type === 'mutual_following';
  const viewer = await resolveFeedActor(request);
  if (isMutual && !viewer?.userId) return Response.json({ error: 'Sign in to view shared connections.', code: 'UNAUTHORIZED' }, { status: 401 });
  if (!process.env.DATABASE_URL) return Response.json({ error: 'Profile storage is not configured.' }, { status: 503 });
  try {
    const database = createDatabaseClient();
    const owner = await database.platformAccount.findFirst({ where: { status: 'active', roles: { has: 'public' }, OR: [{ username: username.toLowerCase() }, { id: username }] }, select: { id: true } });
    if (!owner) return Response.json({ error: 'Profile not found.' }, { status: 404 });
    type FollowRow = { id: string; followerId: string; followingId: string };
    let rows: FollowRow[];
    if (type === 'mutual_followers') {
      rows = cursor
        ? await database.$queryRaw<FollowRow[]>`SELECT ownerFollow."id", ownerFollow."followerId", ownerFollow."followingId" FROM "SocialFollow" ownerFollow INNER JOIN "SocialFollow" viewerFollow ON viewerFollow."followerId" = ownerFollow."followerId" AND viewerFollow."followingId" = ${viewer!.userId} WHERE ownerFollow."followingId" = ${owner.id} AND (ownerFollow."createdAt", ownerFollow."id") < (SELECT "createdAt", "id" FROM "SocialFollow" WHERE "id" = ${cursor}) ORDER BY ownerFollow."createdAt" DESC, ownerFollow."id" DESC LIMIT 31`
        : await database.$queryRaw<FollowRow[]>`SELECT ownerFollow."id", ownerFollow."followerId", ownerFollow."followingId" FROM "SocialFollow" ownerFollow INNER JOIN "SocialFollow" viewerFollow ON viewerFollow."followerId" = ownerFollow."followerId" AND viewerFollow."followingId" = ${viewer!.userId} WHERE ownerFollow."followingId" = ${owner.id} ORDER BY ownerFollow."createdAt" DESC, ownerFollow."id" DESC LIMIT 31`;
    } else if (type === 'mutual_following') {
      rows = cursor
        ? await database.$queryRaw<FollowRow[]>`SELECT ownerFollow."id", ownerFollow."followerId", ownerFollow."followingId" FROM "SocialFollow" ownerFollow INNER JOIN "SocialFollow" viewerFollow ON viewerFollow."followingId" = ownerFollow."followingId" AND viewerFollow."followerId" = ${viewer!.userId} WHERE ownerFollow."followerId" = ${owner.id} AND (ownerFollow."createdAt", ownerFollow."id") < (SELECT "createdAt", "id" FROM "SocialFollow" WHERE "id" = ${cursor}) ORDER BY ownerFollow."createdAt" DESC, ownerFollow."id" DESC LIMIT 31`
        : await database.$queryRaw<FollowRow[]>`SELECT ownerFollow."id", ownerFollow."followerId", ownerFollow."followingId" FROM "SocialFollow" ownerFollow INNER JOIN "SocialFollow" viewerFollow ON viewerFollow."followingId" = ownerFollow."followingId" AND viewerFollow."followerId" = ${viewer!.userId} WHERE ownerFollow."followerId" = ${owner.id} ORDER BY ownerFollow."createdAt" DESC, ownerFollow."id" DESC LIMIT 31`;
    } else {
      const where = type === 'followers' ? { followingId: owner.id } : { followerId: owner.id };
      rows = await database.socialFollow.findMany({ where, orderBy: [{ createdAt: 'desc' }, { id: 'desc' }], take: 31, ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}), select: { id: true, followerId: true, followingId: true } });
    }
    const hasMore = rows.length > 30;
    const page = hasMore ? rows.slice(0, 30) : rows;
    const ids = page.map((row) => type === 'following' || type === 'mutual_following' ? row.followingId : row.followerId);
    const [accounts, businesses, follows] = ids.length ? await Promise.all([
      database.platformAccount.findMany({ where: { id: { in: ids }, status: 'active', roles: { has: 'public' } }, select: { id: true, fullName: true, username: true, avatarUrl: true } }),
      database.directoryEntityRecord.findMany({ where: { id: { in: ids }, isPublished: true, isDemo: false }, select: { id: true, name: true, category: true, attributes: true } }),
      viewer ? database.socialFollow.findMany({ where: { followerId: viewer.userId, followingId: { in: ids } }, select: { followingId: true } }) : Promise.resolve([]),
    ]) : [[], [], []];
    const byId = new Map(accounts.map((account) => [account.id, account]));
    const businessesById = new Map(businesses.map((business) => [business.id, business]));
    const followedIds = new Set(follows.map((follow) => follow.followingId));
    const people = ids.flatMap((id): Connection[] => {
      const account = byId.get(id);
      if (account) return [{ id: account.id, name: account.fullName.trim(), username: account.username, avatarUrl: account.avatarUrl, type: 'person' as const, viewerFollowing: followedIds.has(account.id) }];
      const business = businessesById.get(id);
      if (!business) return [];
      const attributes = typeof business.attributes === 'object' && business.attributes !== null && !Array.isArray(business.attributes) ? business.attributes : {};
      const image = 'logoUrl' in attributes && typeof attributes.logoUrl === 'string' ? attributes.logoUrl : null;
      return [{ id: business.id, name: business.name, username: null, avatarUrl: image, type: 'business' as const, category: business.category, viewerFollowing: followedIds.has(business.id) }];
    });
    return Response.json({ people, nextCursor: hasMore ? page.at(-1)?.id ?? null : null }, { headers: { 'cache-control': isMutual ? 'private, no-store' : 'private, max-age=30, stale-while-revalidate=60' } });
  } catch {
    return Response.json({ error: 'This list could not be loaded. Please retry.' }, { status: 500 });
  }
}
