import { createDatabaseClient } from '@bidhaalink/database';

export async function GET(request: Request, context: { params: Promise<{ username: string }> }): Promise<Response> {
  const { username } = await context.params;
  const url = new URL(request.url);
  const type = url.searchParams.get('type');
  const cursor = url.searchParams.get('cursor');
  if (!['followers', 'following'].includes(type ?? '')) return Response.json({ error: 'Choose followers or following.' }, { status: 400 });
  if (!process.env.DATABASE_URL) return Response.json({ error: 'Profile storage is not configured.' }, { status: 503 });
  try {
    const database = createDatabaseClient();
    const owner = await database.platformAccount.findFirst({ where: { status: 'active', roles: { has: 'public' }, OR: [{ username: username.toLowerCase() }, { id: username }] }, select: { id: true } });
    if (!owner) return Response.json({ error: 'Profile not found.' }, { status: 404 });
    const where = type === 'followers' ? { followingId: owner.id } : { followerId: owner.id };
    const rows = await database.socialFollow.findMany({ where, orderBy: [{ createdAt: 'desc' }, { id: 'desc' }], take: 31, ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}), select: { id: true, followerId: true, followingId: true } });
    const hasMore = rows.length > 30;
    const page = hasMore ? rows.slice(0, 30) : rows;
    const ids = page.map((row) => type === 'followers' ? row.followerId : row.followingId);
    const accounts = ids.length ? await database.platformAccount.findMany({ where: { id: { in: ids }, status: 'active', roles: { has: 'public' } }, select: { id: true, fullName: true, username: true, avatarUrl: true } }) : [];
    const byId = new Map(accounts.map((account) => [account.id, account]));
    const people = ids.flatMap((id) => { const account = byId.get(id); return account ? [{ id: account.id, name: account.fullName.trim(), username: account.username, avatarUrl: account.avatarUrl }] : []; });
    return Response.json({ people, nextCursor: hasMore ? page.at(-1)?.id ?? null : null }, { headers: { 'cache-control': 'private, max-age=30, stale-while-revalidate=60' } });
  } catch {
    return Response.json({ error: 'This list could not be loaded. Please retry.' }, { status: 500 });
  }
}
