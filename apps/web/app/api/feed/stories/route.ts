import { createDatabaseClient } from '@bidhaalink/database';
import { SOCIAL_MEDIA_LIMITS } from '../../../../../../domains/social-platform/src/media/index.ts';
import { resolveFeedActor } from '../_auth';
import { verifySocialAsset } from '../media/_cloudinary';

export async function GET(): Promise<Response> {
  if (!process.env.DATABASE_URL) return Response.json({ error: 'DATABASE_URL is required', code: 'FEED_DATABASE_UNCONFIGURED' }, { status: 503 });
  try {
    const database = createDatabaseClient();
    const stories = await database.story.findMany({ where: { expiresAt: { gt: new Date() } }, orderBy: { createdAt: 'desc' }, take: 50 });
    return Response.json({ stories });
  } catch { return Response.json({ error: 'Stories could not be loaded', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}

export async function POST(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const userId = actor.userId;
  let body: { mediaUrl?: unknown; text?: unknown; duration?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  const text = typeof body.text === 'string' ? body.text.trim() : '';
  const mediaUrl = typeof body.mediaUrl === 'string' ? body.mediaUrl : null;
  const duration = typeof body.duration === 'number' ? body.duration : 5;
  if ((!text && !mediaUrl) || text.length > 240 || !Number.isInteger(duration) || duration < 3 || duration > 30) return Response.json({ error: 'Add a short story and choose a duration from 3 to 30 seconds.', code: 'VALIDATION' }, { status: 400 });
  if (mediaUrl) {
    let url: URL;
    try { url = new URL(mediaUrl); } catch { return Response.json({ error: 'Choose a verified image or video upload.', code: 'VALIDATION' }, { status: 400 }); }
    const match = url.pathname.match(/^\/[^/]+\/(image|video)\/upload\/(?:v\d+\/)?(bidhaalink\/social\/bidhaalink_social_[A-Za-z0-9_-]+)\.(jpg|jpeg|png|webp|gif|mp4|webm|mov)$/u);
    const resourceType = match?.[1] as 'image' | 'video' | undefined;
    const publicId = match?.[2];
    const format = match?.[3]?.toLowerCase();
    if (url.protocol !== 'https:' || !resourceType || !publicId || !format) return Response.json({ error: 'Choose a verified image or video upload.', code: 'VALIDATION' }, { status: 400 });
    const asset = await verifySocialAsset(publicId, resourceType, userId);
    const isVideo = resourceType === 'video';
    const limit = isVideo ? Math.min(SOCIAL_MEDIA_LIMITS.videoBytes, 100 * 1024 * 1024) : SOCIAL_MEDIA_LIMITS.imageBytes;
    if (!asset || asset.secureUrl !== url.toString() || asset.format !== format || asset.bytes > limit || (isVideo && (asset.duration === null || asset.duration <= 0 || asset.duration > 30))) return Response.json({ error: 'This media could not be verified or is over the story limit.' }, { status: 400 });
  }
  try {
    const database = createDatabaseClient();
    const story = await database.story.create({
      data: {
        id: crypto.randomUUID(),
        userId,
        ...(mediaUrl ? { mediaUrl } : {}),
        ...(text ? { text } : {}),
        duration,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    });
    return Response.json({ story, event: 'feed.story.created' }, { status: 201 });
  } catch { return Response.json({ error: 'Story could not be created', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}
