import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../_auth';
import { SOCIAL_MEDIA_LIMITS, socialPostFormatFromUpload } from '../../../../../../../domains/social-platform/src/media/index.ts';
import { verifySocialAsset } from '../../media/_cloudinary';

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const { id } = await context.params;
  const actor = await resolveFeedActor(_request);
  if (!process.env.DATABASE_URL) return Response.json({ error: 'DATABASE_URL is required', code: 'FEED_DATABASE_UNCONFIGURED' }, { status: 503 });
  try {
    const database = createDatabaseClient();
    const feedPost = await database.socialFeedPost.findUnique({ where: { id } });
    if (feedPost) {
      if (feedPost.status !== 'published' || feedPost.visibility !== 'public') {
        if (feedPost.authorId !== actor?.userId) return Response.json({ error: 'Post not found', code: 'NOT_FOUND' }, { status: 404 });
      }
      return Response.json({ post: feedPost, viewerOwns: feedPost.authorId === actor?.userId }, { headers: { 'cache-control': 'private, no-store' } });
    }
    const post = await database.post.findFirst({
      where: { id, status: { not: 'deleted' } },
      include: { engagements: true, comments: true, saves: true, shares: true, views: true, rankings: true },
    });
    if (!post) return Response.json({ error: 'Post not found', code: 'NOT_FOUND' }, { status: 404 });
    return Response.json({ post });
  } catch (error) {
    return Response.json({ error: 'Unable to load post', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const { id } = await context.params;
  let body: { body?: unknown; title?: unknown; privacy?: unknown; visibility?: unknown; status?: unknown; mediaUrls?: unknown; allowComments?: unknown; allowShares?: unknown; allowSaves?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (!process.env.DATABASE_URL) return Response.json({ error: 'DATABASE_URL is required', code: 'FEED_DATABASE_UNCONFIGURED' }, { status: 503 });
  try {
    const database = createDatabaseClient();
    const feedPost = await database.socialFeedPost.findUnique({ where: { id } });
    if (feedPost) {
      if (feedPost.authorId !== actor.userId && actor.role !== 'admin') return Response.json({ error: 'You cannot update this post', code: 'FORBIDDEN' }, { status: 403 });
      const text = typeof body.body === 'string' ? body.body.trim() : feedPost.body;
      const title = typeof body.title === 'string' ? body.title.trim().slice(0, 180) : feedPost.title;
      const mediaUrls = body.mediaUrls === undefined ? feedPost.mediaUrls : body.mediaUrls;
      const requestedVisibility = body.visibility ?? body.privacy;
      let visibility: 'public' | 'authorized' | 'private' | undefined;
      if (requestedVisibility !== undefined) {
        if (requestedVisibility === 'public') visibility = 'public';
        else if (requestedVisibility === 'private') visibility = 'private';
        else if (requestedVisibility === 'authorized' || requestedVisibility === 'followers' || requestedVisibility === 'friends') visibility = 'authorized';
        else return Response.json({ error: 'Choose a valid post privacy setting.', code: 'VALIDATION' }, { status: 400 });
      }
      const interactionUpdates: { allowComments?: boolean; allowShares?: boolean; allowSaves?: boolean } = {};
      for (const key of ['allowComments', 'allowShares', 'allowSaves'] as const) {
        if (body[key] === undefined) continue;
        if (typeof body[key] !== 'boolean') return Response.json({ error: 'Interaction settings must be true or false.', code: 'VALIDATION' }, { status: 400 });
        interactionUpdates[key] = body[key];
      }
      if (!Array.isArray(mediaUrls) || mediaUrls.length > 10 || new Set(mediaUrls).size !== mediaUrls.length || mediaUrls.some((url) => typeof url !== 'string' || url.length > 2048 || !url.startsWith('https://'))) return Response.json({ error: 'Choose up to 10 unique secure media files.' }, { status: 400 });
      if (text.length > 5000 || (!text && mediaUrls.length === 0)) return Response.json({ error: 'Add a caption or media to your post.' }, { status: 400 });
      const previous = new Set(feedPost.mediaUrls);
      const formats = new Set<string>();
      for (const value of mediaUrls as string[]) {
        let url: URL;
        try { url = new URL(value); } catch { return Response.json({ error: 'A media link is invalid.' }, { status: 400 }); }
        const match = url.pathname.match(/^\/[^/]+\/(image|video|raw)\/upload\/(?:v\d+\/)?(bidhaalink\/social\/bidhaalink_social_[A-Za-z0-9_-]+)\.(jpg|jpeg|png|webp|gif|mp4|webm|mov|mp3|wav|m4a|aac|ogg|pdf|txt|csv|doc|docx|xls|xlsx|ppt|pptx|rtf)$/u);
        if (!match?.[1] || !match[2] || !match[3]) return Response.json({ error: 'Choose verified BidhaaLink media.' }, { status: 400 });
        const resourceType = match[1] as 'image' | 'video' | 'raw';
        const extension = match[3];
        const mediaFormat = socialPostFormatFromUpload(resourceType, extension);
        if (!mediaFormat) return Response.json({ error: 'This media type is not supported.' }, { status: 400 });
        formats.add(mediaFormat);
        if (!previous.has(value)) {
          const asset = await verifySocialAsset(match[2], resourceType, actor.userId);
          const limit = mediaFormat === 'video' ? SOCIAL_MEDIA_LIMITS.videoBytes : mediaFormat === 'audio' ? SOCIAL_MEDIA_LIMITS.audioBytes : mediaFormat === 'file' ? SOCIAL_MEDIA_LIMITS.documentBytes : SOCIAL_MEDIA_LIMITS.imageBytes;
          if (!asset || asset.secureUrl !== url.toString() || asset.bytes > limit || (mediaFormat === 'video' && (asset.duration === null || asset.duration <= 0 || asset.duration > SOCIAL_MEDIA_LIMITS.videoSeconds)) || (mediaFormat === 'audio' && (asset.duration === null || asset.duration <= 0 || asset.duration > SOCIAL_MEDIA_LIMITS.audioSeconds))) return Response.json({ error: 'New media must be verified uploads from your account and within the upload limits.' }, { status: 400 });
        }
      }
      if (formats.size > 1) return Response.json({ error: 'Keep all attached media in one format.' }, { status: 400 });
      const updatedFormat = formats.size ? [...formats][0] as 'photo' | 'video' | 'audio' | 'file' : 'text';
      const updated = await database.socialFeedPost.update({ where: { id }, data: { body: text, title: title || null, format: updatedFormat, mediaUrls: mediaUrls as string[], mediaUrl: (mediaUrls as string[])[0] ?? null, ...(visibility ? { visibility } : {}), ...interactionUpdates, updatedAt: new Date() } });
      return Response.json({ post: updated, event: 'feed.post.updated' });
    }
    const existing = await database.post.findUnique({ where: { id } });
    if (!existing) return Response.json({ error: 'Post not found', code: 'NOT_FOUND' }, { status: 404 });
    if (existing.authorId !== actor.userId && existing.authorBusinessId !== actor.userId && actor.role !== 'admin') {
      return Response.json({ error: 'You cannot update this post', code: 'FORBIDDEN' }, { status: 403 });
    }
    const post = await database.post.update({
      where: { id },
      data: {
        ...(typeof body.body === 'string' ? { body: body.body } : {}),
        ...(typeof body.title === 'string' ? { title: body.title } : {}),
        ...(typeof body.privacy === 'string' ? { privacy: body.privacy } : {}),
        ...(body.status === 'draft' || body.status === 'published' ? { status: body.status } : {}),
      },
    });
    return Response.json({ post, event: 'feed.post.updated' });
  } catch (error) {
    return Response.json({ error: 'Post could not be updated', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const { id } = await context.params;
  if (!process.env.DATABASE_URL) return Response.json({ error: 'DATABASE_URL is required', code: 'FEED_DATABASE_UNCONFIGURED' }, { status: 503 });
  try {
    const database = createDatabaseClient();
    const feedPost = await database.socialFeedPost.findUnique({ where: { id }, select: { id: true, authorId: true } });
    if (feedPost) {
      if (feedPost.authorId !== actor.userId && actor.role !== 'admin') return Response.json({ error: 'You cannot delete this post', code: 'FORBIDDEN' }, { status: 403 });
      await database.socialFeedPost.update({ where: { id }, data: { status: 'archived', visibility: 'private', updatedAt: new Date() } });
      return Response.json({ event: 'feed.post.deleted', deleted: true });
    }
    const existing = await database.post.findUnique({ where: { id } });
    if (!existing) return Response.json({ error: 'Post not found', code: 'NOT_FOUND' }, { status: 404 });
    if (existing.authorId !== actor.userId && existing.authorBusinessId !== actor.userId && actor.role !== 'admin') {
      return Response.json({ error: 'You cannot delete this post', code: 'FORBIDDEN' }, { status: 403 });
    }
    await database.post.update({ where: { id }, data: { status: 'deleted' } });
    return Response.json({ event: 'feed.post.deleted', deleted: true });
  } catch (error) {
    return Response.json({ error: 'Post could not be deleted', code: 'FEED_UNAVAILABLE' }, { status: 500 });
  }
}
