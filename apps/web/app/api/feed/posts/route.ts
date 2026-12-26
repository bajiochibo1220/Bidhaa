import { randomUUID } from 'node:crypto';
import { createDatabaseClient } from '@bidhaalink/database';
import { normalizeComposerPublishState, validateUserPostDraft } from '../../../../../../domains/social-platform/src/feed/index.ts';
import { SOCIAL_MEDIA_LIMITS, socialPostFormatFromUpload } from '../../../../../../domains/social-platform/src/media/index.ts';
import { DEFAULT_CATEGORIES } from '../../../../../../packages/shared-kernel/src/category-registry/index.ts';
import { verifySocialAsset } from '../media/_cloudinary';
import { resolveFeedActor } from '../_auth';

function secureMediaList(input: unknown): string[] | null {
  if (input === undefined) return [];
  if (!Array.isArray(input) || input.length > 10) return null;
  const result: string[] = [];
  for (const item of input) {
    if (typeof item !== 'string' || item.length > 2048) return null;
    try { const url = new URL(item); if (url.protocol !== 'https:') return null; result.push(url.toString()); }
    catch { return null; }
  }
  return result;
}

async function verifyOwnedMedia(urls: readonly string[], ownerId: string, format: string): Promise<boolean> {
  if (format === 'audio' && urls.length !== 1) return false;
  if (format === 'video' && (urls.length < 1 || urls.length > 10)) return false;
  if (['photo', 'file'].includes(format) && urls.length === 0) return false;
  for (const value of urls) {
    let url: URL;
    try { url = new URL(value); } catch { return false; }
    const match = url.pathname.match(/^\/[^/]+\/(image|video|raw)\/upload\/(?:v\d+\/)?bidhaalink\/social\/([A-Za-z0-9_-]+)\.(jpg|jpeg|png|webp|gif|mp4|webm|mov|mp3|wav|m4a|aac|ogg|pdf|txt|csv|doc|docx|xls|xlsx|ppt|pptx|rtf)$/u);
    if (!match || !match[1] || !match[2] || !match[3]) return false;
    const resourceType = match[1] as 'image' | 'video' | 'raw';
    const extension = match[3];
    const mediaFormat = socialPostFormatFromUpload(resourceType, extension);
    if (!mediaFormat) return false;
    if (mediaFormat !== format) return false;
    const publicId = `bidhaalink/social/${match[2]}`;
    const media = await verifySocialAsset(publicId, resourceType, ownerId);
    const maxBytes = mediaFormat === 'photo' ? SOCIAL_MEDIA_LIMITS.imageBytes
      : mediaFormat === 'video' ? SOCIAL_MEDIA_LIMITS.videoBytes
        : mediaFormat === 'audio' ? SOCIAL_MEDIA_LIMITS.audioBytes : SOCIAL_MEDIA_LIMITS.documentBytes;
    const maxDuration = mediaFormat === 'audio' ? SOCIAL_MEDIA_LIMITS.audioSeconds : SOCIAL_MEDIA_LIMITS.videoSeconds;
    if (!media || media.secureUrl !== url.toString() || media.bytes > maxBytes || (resourceType === 'video' && (media.duration === null || media.duration <= 0 || media.duration > maxDuration))) return false;
  }
  return true;
}

function inferUserPostFormat(urls: readonly string[]): 'text' | 'photo' | 'video' | 'audio' | 'file' | null {
  if (!urls.length) return 'text';
  const formats = urls.map((value) => {
    try {
      const match = new URL(value).pathname.match(/^\/[^/]+\/(image|video|raw)\/upload\/(?:v\d+\/)?bidhaalink\/social\/[A-Za-z0-9_-]+\.(jpg|jpeg|png|webp|gif|mp4|webm|mov|mp3|wav|m4a|aac|ogg|pdf|txt|csv|doc|docx|xls|xlsx|ppt|pptx|rtf)$/u);
      if (!match?.[1] || !match[2]) return null;
      const resourceType = match[1];
      const extension = match[2];
      return socialPostFormatFromUpload(resourceType, extension);
    } catch {
      return null;
    }
  });
  if (formats.some((format) => format === null) || new Set(formats).size !== 1) return null;
  const format = formats[0];
  if (!format) return null;
  if ((format === 'video' || format === 'audio') && urls.length !== 1) return null;
  return format;
}

export async function POST(request: Request): Promise<Response> {
  const sessionActor = await resolveFeedActor(request);
  const actor = sessionActor ? { id: sessionActor.userId, role: sessionActor.role } : null;
  if (!actor) return Response.json({ error: 'Sign in to create a post.', code: 'UNAUTHORIZED' }, { status: 401 });
  if (!process.env.DATABASE_URL) return Response.json({ error: 'Feed storage is not configured.', code: 'FEED_DATABASE_UNCONFIGURED' }, { status: 503 });
  let body: Record<string, unknown>;
  try { const value: unknown = await request.json(); if (typeof value !== 'object' || value === null || Array.isArray(value)) throw new TypeError(); body = value as Record<string, unknown>; }
  catch { return Response.json({ error: 'Request body must be valid JSON.', code: 'VALIDATION' }, { status: 400 }); }
  const text = typeof body.body === 'string' ? body.body.trim() : '';
  const privacy = typeof body.privacy === 'string' ? body.privacy : 'public';
  const allowComments = typeof body.allowComments === 'boolean' ? body.allowComments : true;
  const allowShares = typeof body.allowShares === 'boolean' ? body.allowShares : true;
  const allowSaves = typeof body.allowSaves === 'boolean' ? body.allowSaves : true;
  const publish = typeof body.publish === 'string' ? body.publish : 'publish';
  const cardTypeInput = typeof body.cardType === 'string' ? body.cardType.replaceAll('-', '_') : 'user_post';
  const cardTypes = ['user_post', 'product', 'service', 'job', 'event', 'article', 'reel', 'live', 'story', 'scholarship', 'course', 'property', 'produce', 'equipment'];
  const mediaUrls = secureMediaList(body.mediaUrls);
  if (!mediaUrls) return Response.json({ error: 'Attached media must use secure HTTPS links.', code: 'VALIDATION' }, { status: 400 });
  const isCustomer = actor.role === 'public';
  const inferredFormat = isCustomer ? inferUserPostFormat(mediaUrls) : null;
  const category = isCustomer ? '' : typeof body.category === 'string' ? body.category : '';
  const format = isCustomer ? inferredFormat ?? '' : typeof body.format === 'string' ? body.format : 'text';
  const cardType = isCustomer ? 'user_post' : cardTypes.includes(cardTypeInput) ? cardTypeInput : '';
  if (text.length > 5000 || (!isCustomer && !DEFAULT_CATEGORIES.some((item) => item.slug === category)) || !['text', 'photo', 'video', 'audio', 'file', 'article'].includes(format) || !cardType) return Response.json({ error: 'Check the post text, category, format and attached media.', code: 'VALIDATION' }, { status: 400 });
  if (isCustomer && body.cardType !== undefined && !['user_post', 'user-post'].includes(String(body.cardType))) return Response.json({ error: 'Customer accounts can only publish community posts.', code: 'FORBIDDEN' }, { status: 403 });
  try { validateUserPostDraft({ body: text, category, privacy, format, mediaCount: mediaUrls.length }); }
  catch (cause) { return Response.json({ error: cause instanceof Error ? cause.message : 'Check your post details.', code: 'VALIDATION' }, { status: 400 }); }
  if (['photo', 'video'].includes(format) && mediaUrls.length === 0) return Response.json({ error: 'Add media for this post type.', code: 'VALIDATION' }, { status: 400 });
  if (mediaUrls.length > 0 && !(await verifyOwnedMedia(mediaUrls, actor.id, format))) return Response.json({ error: 'Attached media must be a verified upload from your account and meet the post media limits.', code: 'MEDIA_INVALID' }, { status: 400 });
  const price = isCustomer || body.price === undefined || body.price === null || body.price === '' ? undefined : Number(body.price);
  if ((cardType === 'product' && (price === undefined || !Number.isFinite(price) || price < 0 || price > 10_000_000_000)) || (price !== undefined && (!Number.isFinite(price) || price < 0))) return Response.json({ error: 'Enter a valid product price.', code: 'VALIDATION' }, { status: 400 });
  const eventAt = !isCustomer && typeof body.eventAt === 'string' ? new Date(body.eventAt) : undefined;
  if (cardType === 'event' && (!eventAt || Number.isNaN(eventAt.getTime()))) return Response.json({ error: 'Add the event date and time.', code: 'VALIDATION' }, { status: 400 });
  let status: 'draft' | 'scheduled' | 'published';
  try { status = normalizeComposerPublishState(publish); }
  catch (cause) { return Response.json({ error: cause instanceof Error ? cause.message : 'Choose a valid publishing option.', code: 'VALIDATION' }, { status: 400 }); }
  const scheduledAt = typeof body.scheduledAt === 'string' ? new Date(body.scheduledAt) : null;
  if (publish === 'schedule' && (!scheduledAt || Number.isNaN(scheduledAt.getTime()) || scheduledAt.getTime() < Date.now() + 10 * 60_000 || scheduledAt.getTime() > Date.now() + 90 * 86_400_000)) return Response.json({ error: 'Choose a publish time at least 10 minutes from now and within the next 90 days.', code: 'VALIDATION' }, { status: 400 });
  if (publish !== 'schedule' && body.scheduledAt !== undefined) return Response.json({ error: 'Remove the scheduled time or choose scheduled publishing.', code: 'VALIDATION' }, { status: 400 });
  if (publish === 'schedule') status = 'scheduled';
  const requestedBusinessId = typeof body.businessId === 'string' ? body.businessId.trim() : '';
  if (actor.role === 'provider' && !requestedBusinessId) return Response.json({ error: 'Choose an approved business workspace to publish for.', code: 'VALIDATION' }, { status: 400 });
  try {
    const database = createDatabaseClient();
    const author = await database.platformAccount.findUnique({ where: { id: actor.id }, select: { fullName: true, username: true, status: true } });
    if (!author || author.status !== 'active') return Response.json({ error: 'An active account is required to publish.', code: 'UNAUTHORIZED' }, { status: 401 });
    let authorName = author.fullName;
    let authorKind: 'user' | 'business' = 'user';
    let authorVerified = false;
    let businessId: string | undefined;
    if (actor.role === 'provider') {
      const application = await database.businessApplication.findFirst({ where: { id: requestedBusinessId, ownerAccountId: actor.id, status: 'approved', category }, select: { id: true, answers: true } });
      if (!application) return Response.json({ error: 'This approved business workspace cannot publish in the selected category.', code: 'BUSINESS_NOT_VERIFIED' }, { status: 403 });
      const answers = typeof application.answers === 'object' && application.answers !== null && !Array.isArray(application.answers) ? application.answers as Record<string, unknown> : {};
      authorName = typeof answers.businessName === 'string' ? answers.businessName : author.fullName;
      const directory = await database.directoryEntityRecord.findUnique({ where: { id: application.id }, select: { verification: true, isPublished: true } });
      authorVerified = directory?.verification === 'verified' && directory.isPublished;
      authorKind = 'business'; businessId = application.id;
    }
    const firstMedia = mediaUrls[0];
    const post = await database.socialFeedPost.create({ data: {
      id: randomUUID(), authorId: actor.id, authorName, authorKind, authorVerified,
      ...(businessId ? { businessId } : {}), cardType: cardType as never, format: format as 'text' | 'photo' | 'video' | 'audio' | 'file' | 'article', category,
      body: text, ...(typeof body.title === 'string' && body.title.trim() ? { title: body.title.trim().slice(0, 180) } : {}),
      ...(firstMedia ? { mediaUrl: firstMedia } : {}), mediaUrls,
      ...(typeof body.mediaAlt === 'string' && body.mediaAlt.trim() ? { mediaAlt: body.mediaAlt.trim().slice(0, 240) } : {}),
      ...(price !== undefined ? { price, currency: 'KES' } : {}), ...(eventAt ? { eventAt } : {}),
      ...(scheduledAt ? { scheduledAt } : {}),
      visibility: privacy === 'public' ? 'public' : privacy === 'private' ? 'private' : 'authorized', status,
      allowComments,
      allowShares,
      allowSaves,
      ...(!isCustomer && body.locationLabel && typeof body.locationLabel === 'string' ? { locationLabel: body.locationLabel.trim().slice(0, 120) } : {}),
    } });
    return Response.json({ post, event: status === 'draft' ? 'feed.post.drafted' : status === 'scheduled' ? 'feed.post.scheduled' : 'feed.post.created' }, { status: 201 });
  } catch { return Response.json({ error: 'Post could not be created. Please try again.', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}
