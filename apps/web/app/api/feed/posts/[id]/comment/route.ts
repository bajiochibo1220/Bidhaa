import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../../_auth';

export async function GET(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const { id } = await context.params;
  try {
    const database = createDatabaseClient();
    const actor = await resolveFeedActor(request);
    const reactionInclude = {
      _count: { select: { engagements: true } },
      engagements: { where: { userId: actor?.userId ?? '', type: 'like' }, select: { id: true } },
    };
    const feedPost = await database.socialFeedPost.findFirst({ where: { id, status: 'published', visibility: 'public', isDemo: false }, select: { id: true } });
    if (feedPost) {
      const comments = await database.socialFeedComment.findMany({
        where: { postId: id, parentCommentId: null },
        include: {
          ...reactionInclude,
          replies: {
            orderBy: { createdAt: 'asc' },
            take: 10,
            include: {
              ...reactionInclude,
              replies: {
                orderBy: { createdAt: 'asc' },
                take: 5,
                include: reactionInclude,
              },
            },
          },
        },
        orderBy: { createdAt: 'asc' },
        take: 50,
      });
      const projectComment = (comment: {
        readonly id: string;
        readonly userId: string;
        readonly content: string;
        readonly createdAt: Date;
        readonly updatedAt: Date;
        readonly deletedAt: Date | null;
        readonly parentCommentId: string | null;
        readonly _count: { readonly engagements: number };
        readonly engagements: readonly { readonly id: string }[];
      }) => ({
        id: comment.id,
        userId: comment.userId,
        content: comment.content,
        createdAt: comment.createdAt,
        updatedAt: comment.updatedAt,
        deletedAt: comment.deletedAt,
        parentCommentId: comment.parentCommentId,
        likeCount: comment._count.engagements,
        viewerLiked: comment.engagements.length > 0,
        viewerOwns: actor?.userId === comment.userId,
      });
      return Response.json({
        comments: comments.map(({ replies, ...comment }) => ({
          ...projectComment(comment),
          replies: replies.map(({ replies: nestedReplies, ...reply }) => ({
            ...projectComment(reply),
            replies: nestedReplies.map(projectComment),
          })),
        })),
      }, { headers: { 'cache-control': 'private, no-store' } });
    }
    const post = await database.post.findFirst({ where: { id, status: 'published', privacy: 'public' }, select: { id: true } });
    if (!post) return Response.json({ error: 'Post not found', code: 'NOT_FOUND' }, { status: 404 });
    const comments = await database.postComment.findMany({ where: { postId: id, deletedAt: null }, orderBy: { createdAt: 'asc' }, take: 100 });
    return Response.json({ comments }, { headers: { 'cache-control': 'private, no-store' } });
  } catch {
    return Response.json({ error: 'Comments could not be loaded', code: 'FEED_UNAVAILABLE' }, { status: 503 });
  }
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const userId = actor.userId;
  const { id } = await context.params;
  let body: { content?: unknown; parentCommentId?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (typeof body.content !== 'string' || !body.content.trim() || body.content.length > 2000) return Response.json({ error: 'Write a comment of up to 2,000 characters.', code: 'VALIDATION' }, { status: 400 });
  if (body.parentCommentId !== undefined && (typeof body.parentCommentId !== 'string' || body.parentCommentId.length > 200)) return Response.json({ error: 'The comment to reply to is invalid.', code: 'VALIDATION' }, { status: 400 });
  try {
    const database = createDatabaseClient();
    const feedPost = await database.socialFeedPost.findFirst({ where: { id, status: 'published', visibility: 'public', isDemo: false }, select: { id: true } });
    if (feedPost) {
      const controls = await database.socialFeedPost.findUnique({ where: { id }, select: { allowComments: true } });
      if (controls && !controls.allowComments) {
        return Response.json({ error: 'Comments are turned off for this post.', code: 'COMMENTS_DISABLED' }, { status: 403 });
      }
      if (typeof body.parentCommentId === 'string') {
        const parent = await database.socialFeedComment.findFirst({
          where: { id: body.parentCommentId, postId: id, deletedAt: null },
          select: { id: true, parentCommentId: true },
        });
        if (!parent) return Response.json({ error: 'The comment to reply to is no longer available.', code: 'NOT_FOUND' }, { status: 404 });
        if (parent.parentCommentId) {
          const grandparent = await database.socialFeedComment.findFirst({
            where: { id: parent.parentCommentId, postId: id },
            select: { parentCommentId: true },
          });
          if (!grandparent || grandparent.parentCommentId) {
            return Response.json({ error: 'Replies can be nested up to three levels.', code: 'MAX_COMMENT_DEPTH' }, { status: 400 });
          }
        }
      }
      const comment = await database.socialFeedComment.create({ data: { id: crypto.randomUUID(), postId: id, userId, content: body.content.trim(), ...(typeof body.parentCommentId === 'string' ? { parentCommentId: body.parentCommentId } : {}) } });
      return Response.json({ comment, event: 'feed.post.commented' }, { status: 201 });
    }
    const post = await database.post.findUnique({ where: { id } });
    if (!post || post.status !== 'published' || post.privacy !== 'public') return Response.json({ error: 'Post not found', code: 'NOT_FOUND' }, { status: 404 });
    const comment = await database.postComment.create({
      data: {
        id: crypto.randomUUID(),
        postId: id,
        userId,
        content: body.content.trim(),
        ...(typeof body.parentCommentId === 'string' ? { parentCommentId: body.parentCommentId } : {}),
      },
    });
    return Response.json({ comment, event: 'feed.post.commented' }, { status: 201 });
  } catch {
    return Response.json({ error: 'Comment could not be created', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}
