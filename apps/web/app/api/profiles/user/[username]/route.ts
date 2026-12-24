import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../../feed/_auth';
import { publicCustomerLocation } from '../../../../customer-location';

export async function GET(request: Request, context: { params: Promise<{ username: string }> }): Promise<Response> {
  const { username: requestedName } = await context.params;
  if (!requestedName || requestedName.length > 100) return Response.json({ error: 'Profile not found.' }, { status: 404 });
  if (!process.env.DATABASE_URL) return Response.json({ error: 'Profile storage is not configured.' }, { status: 503 });

  try {
    const database = createDatabaseClient();
    const account = await database.platformAccount.findFirst({
      where: {
        status: 'active',
        roles: { has: 'public' },
        OR: [{ username: requestedName.toLowerCase() }, { id: requestedName }],
      },
      select: {
        id: true, fullName: true, username: true, avatarUrl: true, bio: true, email: true, phoneE164: true, showEmail: true, showPhone: true, showLocation: true,
        continent: true, region: true, country: true, countryRegion: true, county: true, subCounty: true, ward: true,
      },
    });
    if (!account) return Response.json({ error: 'Profile not found.' }, { status: 404 });

    const [posts, postCount, followerCount, followingCount, viewer] = await Promise.all([
      database.socialFeedPost.findMany({
        where: { authorId: account.id, authorKind: 'user', status: 'published', visibility: 'public', isDemo: false },
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        take: 30,
        select: { id: true, cardType: true, format: true, title: true, body: true, mediaUrl: true, mediaUrls: true, mediaAlt: true, createdAt: true },
      }),
      database.socialFeedPost.count({
        where: { authorId: account.id, authorKind: 'user', status: 'published', visibility: 'public', isDemo: false },
      }),
      database.socialFollow.count({ where: { followingId: account.id } }),
      database.socialFollow.count({ where: { followerId: account.id } }),
      resolveFeedActor(request),
    ]);
    const viewerFollowing = viewer?.userId && viewer.userId !== account.id
      ? Boolean(await database.socialFollow.findUnique({ where: { followerId_followingId: { followerId: viewer.userId, followingId: account.id } }, select: { id: true } }))
      : false;

    return Response.json({
      profile: {
        id: account.id,
        username: account.username,
        fullName: account.fullName,
        avatarUrl: account.avatarUrl,
        bio: account.bio,
        email: account.showEmail ? account.email : null,
        phone: account.showPhone ? account.phoneE164 : null,
        location: publicCustomerLocation(account, account.showLocation),
        viewerOwns: viewer?.userId === account.id,
        viewerFollowing,
        postCount,
        followerCount,
        followingCount,
      },
      posts: posts.map((post) => ({
        ...post,
        createdAt: post.createdAt.toISOString(),
      })),
    }, { headers: { 'cache-control': 'private, no-store' } });
  } catch {
    return Response.json({ error: 'Profile could not be loaded. Please retry.' }, { status: 500 });
  }
}
