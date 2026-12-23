import { consumeAuthAttempt } from '../../../auth/_runtime';
import { SOCIAL_MEDIA_EXTENSIONS } from '../../../../../../../domains/social-platform/src/media/index.ts';
import { verifySocialAsset } from '../_cloudinary';
import { resolveFeedActor } from '../../_auth';

export async function POST(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Sign in to attach post media.' }, { status: 401 });
  const userId = actor.userId;
  let body: { publicId?: unknown; resourceType?: unknown; purpose?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Uploaded media could not be verified.' }, { status: 400 }); }
  const publicId = typeof body.publicId === 'string' ? body.publicId : '';
  const resourceType = body.resourceType === 'image' || body.resourceType === 'video' || body.resourceType === 'raw' ? body.resourceType : null;
  if (!publicId || !resourceType || (body.purpose !== undefined && body.purpose !== 'comment')) return Response.json({ error: 'Uploaded media could not be verified.' }, { status: 400 });
  const isComment = body.purpose === 'comment';
  if (isComment && resourceType !== 'image') return Response.json({ error: 'Comment attachments must be images.' }, { status: 400 });
  try {
    const limit = await consumeAuthAttempt(request, `social-media-confirm:${userId}`);
    if (!limit.allowed) return Response.json({ error: 'Too many upload confirmations. Please try again later.' }, { status: 429 });
    const asset = await verifySocialAsset(publicId, resourceType, userId);
    const audioFormats = SOCIAL_MEDIA_EXTENSIONS.audio;
    const assetFormat = asset?.format ?? '';
    const allowedFormat = resourceType === 'image'
      ? (SOCIAL_MEDIA_EXTENSIONS.photo as readonly string[]).includes(assetFormat)
      : resourceType === 'video'
        ? ([...SOCIAL_MEDIA_EXTENSIONS.video, ...audioFormats] as readonly string[]).includes(assetFormat)
        : (SOCIAL_MEDIA_EXTENSIONS.file as readonly string[]).includes(assetFormat);
    const isAudio = resourceType === 'video' && (audioFormats as readonly string[]).includes(assetFormat);
    const maxBytes = isComment ? 5 * 1024 * 1024 : resourceType === 'raw' ? 25 * 1024 * 1024 : resourceType === 'video' ? 50 * 1024 * 1024 : 10 * 1024 * 1024;
    const maxDuration = isAudio ? 300 : 90;
    if (!asset || asset.bytes < 1 || asset.bytes > maxBytes || !allowedFormat || (resourceType === 'video' && (asset.duration === null || asset.duration > maxDuration))) return Response.json({ error: 'The uploaded file could not be verified or exceeds the media limits.' }, { status: 400 });
    return Response.json({ mediaUrl: asset.secureUrl, resourceType, bytes: asset.bytes, duration: asset.duration }, { headers: { 'cache-control': 'no-store' } });
  } catch { return Response.json({ error: 'Uploaded media could not be verified.' }, { status: 503 }); }
}
