import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../../_auth';

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const userId = actor.userId;
  const { id } = await context.params;
  let body: { channel?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  const channel = typeof body.channel === 'string' ? body.channel : 'copy_link';
  if (!['feed','story','dm','whatsapp','sms','email','external','copy_link','facebook','twitter'].includes(channel)) {
    return Response.json({ error: 'Invalid share channel', code: 'VALIDATION' }, { status: 400 });
  }
  try {
    const database = createDatabaseClient();
    const feedPost = await database.socialFeedPost.findFirst({ where: { id, status: 'published', visibility: 'public' }, select: { id: true, authorName: true, authorKind: true, cardType: true, format: true, category: true, title: true, body: true, mediaUrl: true, mediaUrls: true, mediaAlt: true, businessId: true, price: true, currency: true, eventAt: true, locationLabel: true, landmark: true, latitude: true, longitude: true } });
    if (feedPost) {
      const controls = channel === 'feed' ? null : await database.socialFeedPost.findUnique({ where: { id }, select: { allowShares: true } });
      if (controls && !controls.allowShares) {
        return Response.json({ error: 'Sharing is turned off for this post.', code: 'SHARING_DISABLED' }, { status: 403 });
      }
      if (channel === 'feed') {
        const account = await database.platformAccount.findUnique({ where: { id: userId }, select: { fullName: true, roles: true, status: true } });
        if (!account || account.status !== 'active' || !account.roles.includes('public')) return Response.json({ error: 'An active customer account is required to repost.', code: 'ACCOUNT_REQUIRED' }, { status: 403 });
        const repost = await database.$transaction(async (transaction) => {
          const created = await transaction.socialFeedPost.create({ data: {
          id: crypto.randomUUID(), authorId: userId, authorKind: 'user', authorName: account.fullName.trim(), authorVerified: false,
          cardType: feedPost.cardType, format: feedPost.format, category: feedPost.category, title: feedPost.title,
          body: `Reposted from ${feedPost.authorName}\n\n${feedPost.body}`, mediaUrl: feedPost.mediaUrl, mediaUrls: feedPost.mediaUrls, mediaAlt: feedPost.mediaAlt,
          ...(feedPost.businessId ? { businessId: feedPost.businessId } : {}), ...(feedPost.price !== null ? { price: feedPost.price, currency: feedPost.currency } : {}),
          ...(feedPost.eventAt ? { eventAt: feedPost.eventAt } : {}), ...(feedPost.locationLabel ? { locationLabel: feedPost.locationLabel } : {}),
          ...(feedPost.landmark ? { landmark: feedPost.landmark } : {}), ...(feedPost.latitude !== null ? { latitude: feedPost.latitude } : {}), ...(feedPost.longitude !== null ? { longitude: feedPost.longitude } : {}),
          visibility: 'public', status: 'published', allowComments: true, allowShares: true, allowSaves: true,
          }, select: { id: true } });
          await transaction.socialFeedShare.create({ data: { id: crypto.randomUUID(), postId: id, userId, channel } });
          return created;
        });
        return Response.json({ shared: true, repostId: repost.id, channel, event: 'feed.post.reposted' }, { status: 201 });
      }
      await database.socialFeedShare.create({ data: { id: crypto.randomUUID(), postId: id, userId, channel } });
      return Response.json({ shared: true, channel, event: 'feed.post.shared' }, { status: 201 });
    }
    await database.postShare.create({ data: { id: crypto.randomUUID(), postId: id, userId, channel } });
    return Response.json({ shared: true, channel, event: 'feed.post.shared' }, { status: 201 });
  } catch {
    return Response.json({ error: 'Share could not be recorded', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}
