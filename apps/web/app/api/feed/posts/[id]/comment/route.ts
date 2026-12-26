import { createDatabaseClient } from '@bidhaalink/database';
import { validateComment, validateCommentMentions } from '../../../../../../../../domains/social-platform/src/feed/index.ts';
import { SOCIAL_MEDIA_EXTENSIONS, SOCIAL_MEDIA_LIMITS } from '../../../../../../../../domains/social-platform/src/media/index.ts';
import { resolveFeedActor } from '../../../_auth';
import { verifySocialAsset } from '../../../media/_cloudinary';

function commentMediaList(input: unknown): string[] | null {
  if (input === undefined) return [];
  if (!Array.isArray(input) || input.length > 4 || input.some((item) => typeof item !== 'string' || item.length > 2048)) return null;
  const mediaUrls = input as string[];
  return new Set(mediaUrls).size === mediaUrls.length ? mediaUrls : null;
}

function storedCommentMedia(input: readonly string[]): string[] {
  return input.filter((mediaUrl) => {
    try {
      const url = new URL(mediaUrl);
      return url.protocol === 'https:'
        && (url.hostname === 'cloudinary.com' || url.hostname.endsWith('.cloudinary.com'))
        && /^\/[^/]+\/(?:image|raw)\/upload\/(?:v\d+\/)?bidhaalink\/social\/bidhaalink_social_[A-Za-z0-9_-]+\.(?:gif|jpg|jpeg|png|webp|pdf|txt|csv|doc|docx|xls|xlsx|ppt|pptx|rtf)$/iu.test(url.pathname);
    } catch {
      return false;
    }
  });
}

async function verifyCommentMedia(mediaUrls: readonly string[], ownerId: string): Promise<boolean> {
  for (const mediaUrl of mediaUrls) {
    let url: URL;
    try { url = new URL(mediaUrl); } catch { return false; }
    if (url.protocol !== 'https:' || !(url.hostname === 'cloudinary.com' || url.hostname.endsWith('.cloudinary.com'))) return false;
    const match = url.pathname.match(/^\/[^/]+\/(image|raw)\/upload\/(?:v\d+\/)?bidhaalink\/social\/(bidhaalink_social_[A-Za-z0-9_-]+)\.(gif|jpg|jpeg|png|webp|pdf|txt|csv|doc|docx|xls|xlsx|ppt|pptx|rtf)$/iu);
    const publicId = match?.[2];
    const resourceType = match?.[1] as 'image' | 'raw' | undefined;
    const extension = match?.[3]?.toLowerCase();
    if (!publicId || !resourceType || !extension) return false;
    const asset = await verifySocialAsset(publicId, resourceType, ownerId);
    const isImage = resourceType === 'image';
    const allowed = isImage
      ? (SOCIAL_MEDIA_EXTENSIONS.photo as readonly string[]).includes(asset?.format ?? '')
      : (SOCIAL_MEDIA_EXTENSIONS.file as readonly string[]).includes(asset?.format ?? '');
    const maxBytes = isImage ? SOCIAL_MEDIA_LIMITS.commentImageBytes : SOCIAL_MEDIA_LIMITS.commentDocumentBytes;
    if (!asset || asset.secureUrl !== url.toString() || asset.bytes < 1 || asset.bytes > maxBytes || !allowed) return false;
  }
  return true;
}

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
      const authorIds = [...new Set(comments.flatMap((comment) => [comment.userId, ...comment.replies.flatMap((reply) => [reply.userId, ...reply.replies.map((nested) => nested.userId)])]))];
      const accounts = authorIds.length ? await database.platformAccount.findMany({ where: { id: { in: authorIds } }, select: { id: true, fullName: true, username: true, avatarUrl: true, businessApplications: { where: { status: 'approved' }, select: { id: true }, take: 1 } }, take: authorIds.length }) : [];
      const authors = new Map(accounts.map((account) => [account.id, account]));
      const projectComment = (comment: {
        readonly id: string;
        readonly userId: string;
        readonly content: string;
        readonly mediaUrls: readonly string[];
        readonly createdAt: Date;
        readonly updatedAt: Date;
        readonly deletedAt: Date | null;
        readonly parentCommentId: string | null;
        readonly _count: { readonly engagements: number };
        readonly engagements: readonly { readonly id: string }[];
      }) => ({
        id: comment.id,
        userId: comment.userId,
        authorName: authors.get(comment.userId)?.fullName.trim() || 'BidhaaLink member',
        authorUsername: authors.get(comment.userId)?.username,
        authorAvatarUrl: authors.get(comment.userId)?.avatarUrl ?? null,
        authorVerified: (authors.get(comment.userId)?.businessApplications.length ?? 0) > 0,
        content: comment.content,
        mediaUrls: storedCommentMedia(comment.mediaUrls),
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
    const authorIds = [...new Set(comments.map(({ userId }) => userId))];
    const accounts = authorIds.length ? await database.platformAccount.findMany({ where: { id: { in: authorIds } }, select: { id: true, fullName: true, username: true, avatarUrl: true, businessApplications: { where: { status: 'approved' }, select: { id: true }, take: 1 } }, take: authorIds.length }) : [];
    const authors = new Map(accounts.map((account) => [account.id, account]));
    return Response.json({ comments: comments.map((comment) => ({
      id: comment.id,
      userId: comment.userId,
      authorName: authors.get(comment.userId)?.fullName.trim() || 'BidhaaLink member',
      authorUsername: authors.get(comment.userId)?.username,
      authorAvatarUrl: authors.get(comment.userId)?.avatarUrl ?? null,
      authorVerified: (authors.get(comment.userId)?.businessApplications.length ?? 0) > 0,
      parentCommentId: comment.parentCommentId,
      content: comment.content,
      mediaUrls: storedCommentMedia(comment.media),
      createdAt: comment.createdAt,
      updatedAt: comment.updatedAt,
      deletedAt: comment.deletedAt,
    })) }, { headers: { 'cache-control': 'private, no-store' } });
  } catch {
    return Response.json({ error: 'Comments could not be loaded', code: 'FEED_UNAVAILABLE' }, { status: 503 });
  }
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const userId = actor.userId;
  const { id } = await context.params;
  let body: { content?: unknown; parentCommentId?: unknown; mediaUrls?: unknown; mentions?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (typeof body.content !== 'string' || body.content.length > 2000) return Response.json({ error: 'Write a comment of up to 2,000 characters.', code: 'VALIDATION' }, { status: 400 });
  if (body.parentCommentId !== undefined && (typeof body.parentCommentId !== 'string' || body.parentCommentId.length > 200)) return Response.json({ error: 'The comment to reply to is invalid.', code: 'VALIDATION' }, { status: 400 });
  const mediaUrls = commentMediaList(body.mediaUrls);
  if (!mediaUrls) return Response.json({ error: 'Attach up to four valid images or GIFs.', code: 'VALIDATION' }, { status: 400 });
  if (body.mentions !== undefined && (!Array.isArray(body.mentions) || body.mentions.some((userId) => typeof userId !== 'string'))) return Response.json({ error: 'Choose valid accounts for your mentions.', code: 'VALIDATION' }, { status: 400 });
  const mentionedUserIds = (body.mentions ?? []) as string[];
  try { validateCommentMentions(mentionedUserIds); }
  catch (cause) { return Response.json({ error: cause instanceof Error ? cause.message : 'Choose up to ten unique accounts to mention.', code: 'VALIDATION' }, { status: 400 }); }
  try { validateComment(body.content.trim(), typeof body.parentCommentId === 'string' ? body.parentCommentId : null, mediaUrls.length); }
  catch (cause) { return Response.json({ error: cause instanceof Error ? cause.message : 'Write a comment or attach media.', code: 'VALIDATION' }, { status: 400 }); }
  try {
    const database = createDatabaseClient();
    const feedPost = await database.socialFeedPost.findFirst({ where: { id, status: 'published', visibility: 'public', isDemo: false }, select: { id: true } });
    if (feedPost) {
      const controls = await database.socialFeedPost.findUnique({ where: { id }, select: { allowComments: true } });
      if (controls && !controls.allowComments) {
        return Response.json({ error: 'Comments are turned off for this post.', code: 'COMMENTS_DISABLED' }, { status: 403 });
      }
      if (mentionedUserIds.length > 0) {
        const activeAccounts = await database.platformAccount.findMany({ where: { id: { in: mentionedUserIds }, status: 'active' }, select: { id: true } });
        if (activeAccounts.length !== mentionedUserIds.length) return Response.json({ error: 'One or more mentioned accounts are no longer available.', code: 'MENTION_UNAVAILABLE' }, { status: 400 });
      }
      if (!(await verifyCommentMedia(mediaUrls, userId))) return Response.json({ error: 'Comment attachments must be verified uploads from your account and meet the image or document size limits.', code: 'MEDIA_INVALID' }, { status: 400 });
      if (typeof body.parentCommentId === 'string') {
        const parent = await database.socialFeedComment.findFirst({
          where: { id: body.parentCommentId, postId: id, deletedAt: null },
          select: { id: true, parentCommentId: true },
        });
        if (!parent) return Response.json({ error: 'The comment to reply to is no longer available.', code: 'NOT_FOUND' }, { status: 404 });
        if (parent.parentCommentId) return Response.json({ error: 'Replies can be one level deep.', code: 'MAX_COMMENT_DEPTH' }, { status: 400 });
      }
      const comment = await database.socialFeedComment.create({ data: { id: crypto.randomUUID(), postId: id, userId, content: body.content.trim(), mediaUrls, mentions: mentionedUserIds, ...(typeof body.parentCommentId === 'string' ? { parentCommentId: body.parentCommentId } : {}) } });
      const author = await database.platformAccount.findUnique({ where: { id: userId }, select: { fullName: true, username: true, avatarUrl: true, businessApplications: { where: { status: 'approved' }, select: { id: true }, take: 1 } } });
      return Response.json({ comment: { id: comment.id, userId: comment.userId, authorName: author?.fullName.trim() || 'You', authorUsername: author?.username, authorAvatarUrl: author?.avatarUrl ?? null, authorVerified: (author?.businessApplications.length ?? 0) > 0, parentCommentId: comment.parentCommentId, content: comment.content, mediaUrls: comment.mediaUrls, createdAt: comment.createdAt }, event: 'feed.post.commented' }, { status: 201 });
    }
    const post = await database.post.findUnique({ where: { id } });
    if (!post || post.status !== 'published' || post.privacy !== 'public') return Response.json({ error: 'Post not found', code: 'NOT_FOUND' }, { status: 404 });
    if (mentionedUserIds.length > 0) {
      const activeAccounts = await database.platformAccount.findMany({ where: { id: { in: mentionedUserIds }, status: 'active' }, select: { id: true } });
      if (activeAccounts.length !== mentionedUserIds.length) return Response.json({ error: 'One or more mentioned accounts are no longer available.', code: 'MENTION_UNAVAILABLE' }, { status: 400 });
    }
    if (!(await verifyCommentMedia(mediaUrls, userId))) return Response.json({ error: 'Comment attachments must be verified uploads from your account and meet the image or document size limits.', code: 'MEDIA_INVALID' }, { status: 400 });
    if (typeof body.parentCommentId === 'string') {
      const parent = await database.postComment.findFirst({
        where: { id: body.parentCommentId, postId: id, deletedAt: null },
        select: { id: true, parentCommentId: true },
      });
      if (!parent) return Response.json({ error: 'The comment to reply to is no longer available.', code: 'NOT_FOUND' }, { status: 404 });
      if (parent.parentCommentId) return Response.json({ error: 'Replies can be one level deep.', code: 'MAX_COMMENT_DEPTH' }, { status: 400 });
    }
    const comment = await database.postComment.create({
      data: {
        id: crypto.randomUUID(),
        postId: id,
        userId,
        content: body.content.trim(),
        media: mediaUrls,
        mentions: mentionedUserIds,
        ...(typeof body.parentCommentId === 'string' ? { parentCommentId: body.parentCommentId } : {}),
      },
    });
    const author = await database.platformAccount.findUnique({ where: { id: userId }, select: { fullName: true, username: true, avatarUrl: true, businessApplications: { where: { status: 'approved' }, select: { id: true }, take: 1 } } });
    return Response.json({ comment: { id: comment.id, userId: comment.userId, authorName: author?.fullName.trim() || 'You', authorUsername: author?.username, authorAvatarUrl: author?.avatarUrl ?? null, authorVerified: (author?.businessApplications.length ?? 0) > 0, content: comment.content, mediaUrls: comment.media, createdAt: comment.createdAt }, event: 'feed.post.commented' }, { status: 201 });
  } catch {
    return Response.json({ error: 'Comment could not be created', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}
