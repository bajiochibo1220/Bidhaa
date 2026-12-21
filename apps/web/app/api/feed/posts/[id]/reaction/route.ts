import { randomUUID } from 'node:crypto';
import { createDatabaseClient } from '@bidhaalink/database';
import { isSocialReaction, SOCIAL_REACTIONS, type SocialReaction } from '../../../../../../../../domains/social-platform/src/feed/index.ts';
import { resolveFeedActor } from '../../../_auth';

function hasReactionProperty(value: unknown): value is { reaction: unknown } {
  return typeof value === 'object' && value !== null && !Array.isArray(value) && Object.hasOwn(value, 'reaction');
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });

  let payload: unknown;
  try { payload = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON.', code: 'VALIDATION' }, { status: 400 }); }
  if (!hasReactionProperty(payload)) {
    return Response.json({ error: 'Choose a supported reaction or clear your reaction.', code: 'VALIDATION' }, { status: 400 });
  }
  const rawReaction = payload.reaction;
  let requestedReaction: SocialReaction | null;
  if (rawReaction === null) requestedReaction = null;
  else if (isSocialReaction(rawReaction)) requestedReaction = rawReaction;
  else return Response.json({ error: 'Choose a supported reaction or clear your reaction.', code: 'VALIDATION' }, { status: 400 });

  const { id } = await context.params;
  try {
    const database = createDatabaseClient();
    const post = await database.socialFeedPost.findFirst({
      where: { id, status: 'published', visibility: 'public', isDemo: false },
      select: { id: true },
    });
    if (!post) return Response.json({ error: 'Post not found.', code: 'NOT_FOUND' }, { status: 404 });

    const result = await database.$transaction(async (transaction) => {
      const current = await transaction.socialFeedEngagement.findFirst({
        where: { postId: id, userId: actor.userId, type: { in: [...SOCIAL_REACTIONS] } },
        select: { type: true },
      });
      const reaction = current?.type === requestedReaction ? null : requestedReaction;

      await transaction.socialFeedEngagement.deleteMany({
        where: { postId: id, userId: actor.userId, type: { in: [...SOCIAL_REACTIONS] } },
      });
      if (reaction) {
        await transaction.socialFeedEngagement.create({
          data: { id: randomUUID(), postId: id, userId: actor.userId, type: reaction },
        });
      }

      const count = await transaction.socialFeedEngagement.count({
        where: { postId: id, type: { in: [...SOCIAL_REACTIONS] } },
      });
      return { reaction, count };
    }, { isolationLevel: 'Serializable' });

    const event = result.reaction === 'like'
      ? 'feed.post.liked'
      : result.reaction
        ? 'feed.post.reacted'
        : 'feed.post.unliked';
    return Response.json({ ...result, liked: result.reaction !== null, event });
  } catch {
    return Response.json({ error: 'Reaction could not be updated.', code: 'FEED_UNAVAILABLE' }, { status: 503 });
  }
}
