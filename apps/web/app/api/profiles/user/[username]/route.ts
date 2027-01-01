import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../../feed/_auth';
import { publicCustomerLocation } from '../../../../customer-location';

export async function GET(request: Request, context: { params: Promise<{ username: string }> }): Promise<Response> {
  const { username: requestedName } = await context.params;
  const cursor = new URL(request.url).searchParams.get('cursor');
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

    const viewer = await resolveFeedActor(request);
    const viewerOwns = viewer?.userId === account.id;
    const viewerFollowing = viewer?.userId && !viewerOwns
      ? Boolean(await database.socialFollow.findUnique({ where: { followerId_followingId: { followerId: viewer.userId, followingId: account.id } }, select: { id: true } }))
      : false;
    const visiblePostsWhere = {
      authorId: account.id,
      authorKind: 'user' as const,
      status: 'published' as const,
      isDemo: false,
      ...(!viewerOwns ? { visibility: viewerFollowing ? { in: ['public', 'authorized'] as ('public' | 'authorized')[] } : 'public' as const } : {}),
    };
    const [rows, postCount, followerCount, followingCount, stories, listings, listingCount, likesCount] = await Promise.all([
      database.socialFeedPost.findMany({
        where: visiblePostsWhere,
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        take: 31,
        ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
        select: { id: true, cardType: true, format: true, title: true, body: true, mediaUrl: true, mediaUrls: true, mediaAlt: true, visibility: true, createdAt: true },
      }),
      database.socialFeedPost.count({
        where: visiblePostsWhere,
      }),
      database.socialFollow.count({ where: { followingId: account.id } }),
      database.socialFollow.count({ where: { followerId: account.id } }),
      database.story.findMany({
        where: { userId: account.id, expiresAt: { gt: new Date() } },
        orderBy: { createdAt: 'desc' },
        take: 20,
        select: { id: true, mediaUrl: true, text: true, duration: true, createdAt: true, expiresAt: true },
      }),
      database.directoryEntityRecord.findMany({
        where: {
          ownerAccountId: account.id,
          isDemo: false,
          ...(!viewerOwns ? { isPublished: true } : {}),
        },
        orderBy: [{ updatedAt: 'desc' }, { id: 'asc' }],
        take: 30,
        select: { id: true, name: true, category: true, location: true, availability: true, verification: true, isPublished: true },
      }),
      database.directoryEntityRecord.count({
        where: { ownerAccountId: account.id, isDemo: false, ...(!viewerOwns ? { isPublished: true } : {}) },
      }),
      database.socialFeedEngagement.count({ where: { type: 'like', post: { authorId: account.id, authorKind: 'user', status: 'published', isDemo: false } } }),
    ]);
    const hasMorePosts = rows.length > 30;
    const posts = hasMorePosts ? rows.slice(0, 30) : rows;
    return Response.json({
      profile: {
        id: account.id,
        username: account.username,
        fullName: account.fullName,
        avatarUrl: account.avatarUrl,
        bio: account.bio,
        email: viewerOwns || account.showEmail ? account.email : null,
        phone: viewerOwns || account.showPhone ? account.phoneE164 : null,
        ...(viewerOwns ? { showEmail: account.showEmail, showPhone: account.showPhone } : {}),
        location: publicCustomerLocation(account, account.showLocation),
        viewerOwns,
        viewerAuthenticated: Boolean(viewer?.userId),
        viewerFollowing,
        postCount,
        followerCount,
        followingCount,
        listingCount,
        likesCount,
      },
      posts: posts.map((post) => ({
        ...post,
        createdAt: post.createdAt.toISOString(),
      })),
      nextPostCursor: hasMorePosts ? posts.at(-1)?.id ?? null : null,
      stories: stories.map((story) => ({
        ...story,
        createdAt: story.createdAt.toISOString(),
        expiresAt: story.expiresAt.toISOString(),
      })),
      businesses: listings,
    }, { headers: { 'cache-control': 'private, no-store' } });
  } catch {
    return Response.json({ error: 'Profile could not be loaded. Please retry.' }, { status: 500 });
  }
}
