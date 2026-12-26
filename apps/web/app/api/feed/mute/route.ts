import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../_auth';

export async function GET(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  try {
    const database = createDatabaseClient();
    const records = await database.socialMute.findMany({
      where: { muterId: actor.userId },
      select: { mutedId: true },
      orderBy: { createdAt: 'desc' },
    });
    const accounts = await database.platformAccount.findMany({
      where: { id: { in: records.map(({ mutedId }) => mutedId) } },
      select: { id: true, username: true, fullName: true },
    });
    const accountsById = new Map(accounts.map((account) => [account.id, account]));
    return Response.json({
      accounts: records.map(({ mutedId }) => {
        const account = accountsById.get(mutedId);
        return { id: mutedId, username: account?.username ?? null, fullName: account?.fullName ?? 'Unavailable account' };
      }),
    }, { headers: { 'cache-control': 'no-store' } });
  } catch {
    return Response.json({ error: 'Muted accounts could not be loaded.', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}

export async function POST(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  const muterId = actor?.userId;
  let body: { mutedId?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (!muterId) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  if (typeof body.mutedId !== 'string') return Response.json({ error: 'mutedId is required', code: 'VALIDATION' }, { status: 400 });
  if (body.mutedId === muterId) return Response.json({ error: 'You cannot mute your own account.', code: 'VALIDATION' }, { status: 400 });
  try {
    const database = createDatabaseClient();
    await database.socialMute.upsert({ where: { muterId_mutedId: { muterId, mutedId: body.mutedId } }, create: { id: crypto.randomUUID(), muterId, mutedId: body.mutedId }, update: {} });
    return Response.json({ muted: true, event: 'feed.user.muted' }, { status: 201 });
  } catch { return Response.json({ error: 'User could not be muted', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}

export async function DELETE(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  let body: { mutedId?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (typeof body.mutedId !== 'string' || !body.mutedId.trim()) return Response.json({ error: 'mutedId is required', code: 'VALIDATION' }, { status: 400 });
  try {
    const database = createDatabaseClient();
    await database.socialMute.deleteMany({ where: { muterId: actor.userId, mutedId: body.mutedId } });
    return Response.json({ muted: false, event: 'feed.user.unmuted' });
  } catch {
    return Response.json({ error: 'User could not be unmuted.', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}
