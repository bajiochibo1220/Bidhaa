import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../../../feed/_auth';

export async function GET(request: Request, context: { params: Promise<{ username: string }> }): Promise<Response> {
  const { username } = await context.params;
  const url = new URL(request.url);
  const type = url.searchParams.get('type');
  const cursor = url.searchParams.get('cursor');
  if (!['followers', 'following', 'mutual'].includes(type ?? '')) return Response.json({ error: 'Choose a valid connection list.' }, { status: 400 });
  const viewer = type === 'mutual' ? await resolveFeedActor(request) : null;
  if (type === 'mutual' && !viewer?.userId) return Response.json({ error: 'Sign in to view shared followers.', code: 'UNAUTHORIZED' }, { status: 401 });
  if (!process.env.DATABASE_URL) return Response.json({ error: 'Profile storage is not configured.' }, { status: 503 });
  try {
    const database = createDatabaseClient();
    const owner = await database.platformAccount.findFirst({ where: { status: 'active', roles: { has: 'public' }, OR: [{ username: username.toLowerCase() }, { id: username }] }, select: { id: true } });
    if (!owner) return Response.json({ error: 'Profile not found.' }, { status: 404 });
    let sharedFollowerIds: string[] | null = null;
    if (type === 'mutual') {
      const [ownerFollowers, viewerFollowers] = await Promise.all([
        database.socialFollow.findMany({ where: { followingId: owner.id }, select: { followerId: true } }),
        database.socialFollow.findMany({ where: { followingId: viewer!.userId }, select: { followerId: true } }),
      ]);
      const viewerFollowerIds = new Set(viewerFollowers.map((row) => row.followerId));
      sharedFollowerIds = ownerFollowers.filter((row) => viewerFollowerIds.has(row.followerId)).map((row) => row.followerId);
    }
    const where = sharedFollowerIds === null
      ? type === 'followers' ? { followingId: owner.id } : { followerId: owner.id }
      : { followingId: owner.id, followerId: { in: sharedFollowerIds } };
    const rows = await database.socialFollow.findMany({ where, orderBy: [{ createdAt: 'desc' }, { id: 'desc' }], take: 31, ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}), select: { id: true, followerId: true, followingId: true } });
    const hasMore = rows.length > 30;
    const page = hasMore ? rows.slice(0, 30) : rows;
    const ids = page.map((row) => type === 'following' ? row.followingId : row.followerId);
    const accounts = ids.length ? await database.platformAccount.findMany({ where: { id: { in: ids }, status: 'active', roles: { has: 'public' } }, select: { id: true, fullName: true, username: true, avatarUrl: true } }) : [];
    const byId = new Map(accounts.map((account) => [account.id, account]));
    const people = ids.flatMap((id) => { const account = byId.get(id); return account ? [{ id: account.id, name: account.fullName.trim(), username: account.username, avatarUrl: account.avatarUrl }] : []; });
    return Response.json({ people, nextCursor: hasMore ? page.at(-1)?.id ?? null : null }, { headers: { 'cache-control': type === 'mutual' ? 'private, no-store' : 'private, max-age=30, stale-while-revalidate=60' } });
  } catch {
    return Response.json({ error: 'This list could not be loaded. Please retry.' }, { status: 500 });
  }
}
