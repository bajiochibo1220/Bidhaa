import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../_auth';

export async function POST(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  const followerId = actor?.userId;
  let body: { followingId?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (!followerId) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  if (typeof body.followingId !== 'string' || !body.followingId.trim() || body.followingId.length > 200) return Response.json({ error: 'followingId is required', code: 'VALIDATION' }, { status: 400 });
  const followingId = body.followingId.trim();
  if (followingId === followerId) return Response.json({ error: 'You cannot follow your own account.', code: 'SELF_FOLLOW' }, { status: 400 });
  try {
    const database = createDatabaseClient();
    const [account, business] = await Promise.all([
      database.platformAccount.findFirst({ where: { id: followingId, status: 'active', roles: { has: 'public' } }, select: { id: true } }),
      database.directoryEntityRecord.findFirst({ where: { id: followingId, isPublished: true, isDemo: false }, select: { id: true } }),
    ]);
    if (!account && !business) return Response.json({ error: 'This profile is not available to follow.', code: 'NOT_FOUND' }, { status: 404 });
    await database.socialFollow.upsert({
      where: { followerId_followingId: { followerId, followingId } },
      create: { id: crypto.randomUUID(), followerId, followingId },
      update: {},
    });
    return Response.json({ following: true, event: 'feed.follow.created' }, { status: 201 });
  } catch { return Response.json({ error: 'Follow could not be created', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}

export async function DELETE(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  const followerId = actor?.userId;
  if (!followerId) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const followingId = new URL(request.url).searchParams.get('followingId')?.trim();
  if (!followingId || followingId.length > 200) return Response.json({ error: 'followingId is required', code: 'VALIDATION' }, { status: 400 });
  try {
    const database = createDatabaseClient();
    await database.socialFollow.deleteMany({ where: { followerId, followingId } });
    return Response.json({ following: false, event: 'feed.follow.deleted' });
  } catch { return Response.json({ error: 'Follow could not be removed', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}
