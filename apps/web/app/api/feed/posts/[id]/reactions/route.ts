import { createDatabaseClient } from '@bidhaalink/database';
import { isSocialReaction, SOCIAL_REACTIONS, type SocialReaction } from '../../../../../../../../domains/social-platform/src/feed/index.ts';

const emptyCounts = () => Object.fromEntries(SOCIAL_REACTIONS.map((reaction) => [reaction, 0])) as Record<SocialReaction, number>;

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const { id } = await context.params;
  try {
    const database = createDatabaseClient();
    const post = await database.socialFeedPost.findFirst({
      where: { id, status: 'published', visibility: 'public', isDemo: false },
      select: { id: true },
    });
    if (!post) return Response.json({ error: 'Post not found.', code: 'NOT_FOUND' }, { status: 404 });

    const [groups, recent] = await Promise.all([
      database.socialFeedEngagement.groupBy({
        by: ['type'],
        where: { postId: id, type: { in: [...SOCIAL_REACTIONS] } },
        _count: { _all: true },
      }),
      database.socialFeedEngagement.findMany({
        where: { postId: id, type: { in: [...SOCIAL_REACTIONS] } },
        orderBy: { createdAt: 'desc' },
        take: 50,
        select: { userId: true, type: true, createdAt: true },
      }),
    ]);

    const counts = emptyCounts();
    for (const group of groups) {
      if (SOCIAL_REACTIONS.includes(group.type as (typeof SOCIAL_REACTIONS)[number])) {
        counts[group.type as (typeof SOCIAL_REACTIONS)[number]] = group._count._all;
      }
    }

    const latestByUser = new Map<string, { readonly userId: string; readonly type: SocialReaction; readonly createdAt: Date }>();
    for (const reaction of recent) {
      if (isSocialReaction(reaction.type) && !latestByUser.has(reaction.userId)) {
        latestByUser.set(reaction.userId, { ...reaction, type: reaction.type });
      }
    }
    const reactions = [...latestByUser.values()];
    const accounts = reactions.length
      ? await database.platformAccount.findMany({
          where: { id: { in: reactions.map(({ userId }) => userId) }, status: 'active' },
          select: { id: true, fullName: true },
        })
      : [];
    const accountNames = new Map(accounts.map((account) => [account.id, account.fullName]));

    return Response.json({
      counts,
      total: Object.values(counts).reduce((sum, count) => sum + count, 0),
      people: reactions.flatMap((reaction) => {
        const displayName = accountNames.get(reaction.userId);
        return displayName ? [{ displayName, reaction: reaction.type }] : [];
      }),
    }, { headers: { 'cache-control': 'private, no-store' } });
  } catch {
    return Response.json(
      { error: 'Reactions could not be loaded.', code: 'FEED_UNAVAILABLE' },
      { status: 503, headers: { 'cache-control': 'private, no-store' } },
    );
  }
}
