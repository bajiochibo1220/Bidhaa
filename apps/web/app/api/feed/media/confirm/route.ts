import { consumeAuthAttempt } from '../../../auth/_runtime';
import { SOCIAL_MEDIA_EXTENSIONS, SOCIAL_MEDIA_LIMITS } from '../../../../../../../domains/social-platform/src/media/index.ts';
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
  if (isComment && resourceType === 'video') return Response.json({ error: 'Comment attachments must be images or documents.' }, { status: 400 });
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
    const maxBytes = isComment && resourceType === 'image' ? SOCIAL_MEDIA_LIMITS.commentImageBytes
      : isComment && resourceType === 'raw' ? SOCIAL_MEDIA_LIMITS.commentDocumentBytes
        : resourceType === 'raw' ? SOCIAL_MEDIA_LIMITS.documentBytes : isAudio ? SOCIAL_MEDIA_LIMITS.audioBytes : resourceType === 'video' ? SOCIAL_MEDIA_LIMITS.videoBytes : SOCIAL_MEDIA_LIMITS.imageBytes;
    const maxDuration = isAudio ? SOCIAL_MEDIA_LIMITS.audioSeconds : SOCIAL_MEDIA_LIMITS.videoSeconds;
    if (!asset) return Response.json({ error: 'Your media is still being processed. Please retry shortly.', code: 'MEDIA_PROCESSING' }, { status: 503, headers: { 'retry-after': '1', 'cache-control': 'no-store' } });
    const duration = asset.duration;
    if (asset.bytes < 1 || asset.bytes > maxBytes) return Response.json({ error: `The uploaded file is over the ${Math.floor(maxBytes / (1024 * 1024))} MB limit.` }, { status: 400 });
    if (!allowedFormat) return Response.json({ error: 'The storage service returned an unsupported file format. Try a JPEG, PNG, WebP, GIF, MP4, WebM, supported audio file or common document.' }, { status: 400 });
    if (resourceType === 'video' && (duration === null || duration <= 0)) return Response.json({ error: isAudio ? 'Audio processing is still in progress. Please retry shortly.' : 'Video processing is still in progress. Please retry shortly.', code: 'MEDIA_PROCESSING' }, { status: 503, headers: { 'retry-after': '1', 'cache-control': 'no-store' } });
    if (resourceType === 'video' && duration !== null && duration > maxDuration) return Response.json({ error: isAudio ? 'Audio files must be five minutes or shorter.' : 'Videos can be up to eight hours long.' }, { status: 400 });
    return Response.json({ mediaUrl: asset.secureUrl, resourceType, bytes: asset.bytes, duration: asset.duration }, { headers: { 'cache-control': 'no-store' } });
  } catch { return Response.json({ error: 'Uploaded media could not be verified.' }, { status: 503 }); }
}
