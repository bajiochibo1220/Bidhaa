import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../_auth';

export async function GET(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  try {
    const database = createDatabaseClient();
    const records = await database.socialBlock.findMany({
      where: { blockerId: actor.userId },
      select: { blockedId: true },
      orderBy: { createdAt: 'desc' },
    });
    const accounts = await database.platformAccount.findMany({
      where: { id: { in: records.map(({ blockedId }) => blockedId) } },
      select: { id: true, username: true, fullName: true },
    });
    const accountsById = new Map(accounts.map((account) => [account.id, account]));
    return Response.json({
      accounts: records.map(({ blockedId }) => {
        const account = accountsById.get(blockedId);
        return { id: blockedId, username: account?.username ?? null, fullName: account?.fullName ?? 'Unavailable account' };
      }),
    }, { headers: { 'cache-control': 'no-store' } });
  } catch {
    return Response.json({ error: 'Blocked accounts could not be loaded.', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}

export async function POST(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  const blockerId = actor?.userId;
  let body: { blockedId?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (!blockerId) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  if (typeof body.blockedId !== 'string') return Response.json({ error: 'blockedId is required', code: 'VALIDATION' }, { status: 400 });
  if (body.blockedId === blockerId) return Response.json({ error: 'You cannot block your own account.', code: 'VALIDATION' }, { status: 400 });
  try {
    const database = createDatabaseClient();
    await database.socialBlock.upsert({ where: { blockerId_blockedId: { blockerId, blockedId: body.blockedId } }, create: { id: crypto.randomUUID(), blockerId, blockedId: body.blockedId }, update: {} });
    return Response.json({ blocked: true, event: 'feed.user.blocked' }, { status: 201 });
  } catch { return Response.json({ error: 'User could not be blocked', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}

export async function DELETE(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  let body: { blockedId?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (typeof body.blockedId !== 'string' || !body.blockedId.trim()) return Response.json({ error: 'blockedId is required', code: 'VALIDATION' }, { status: 400 });
  try {
    const database = createDatabaseClient();
    await database.socialBlock.deleteMany({ where: { blockerId: actor.userId, blockedId: body.blockedId } });
    return Response.json({ blocked: false, event: 'feed.user.unblocked' });
  } catch {
    return Response.json({ error: 'User could not be unblocked.', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}
