import { consumeAuthAttempt } from '../../../auth/_runtime';
import { verifySocialAsset } from '../_cloudinary';
import { resolveFeedActor } from '../../_auth';

export async function POST(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Sign in to attach post media.' }, { status: 401 });
  const userId = actor.userId;
  let body: { publicId?: unknown; resourceType?: unknown; purpose?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Uploaded media could not be verified.' }, { status: 400 }); }
  const publicId = typeof body.publicId === 'string' ? body.publicId : '';
  const resourceType = body.resourceType === 'image' || body.resourceType === 'video' ? body.resourceType : null;
  if (!publicId || !resourceType || (body.purpose !== undefined && body.purpose !== 'comment')) return Response.json({ error: 'Uploaded media could not be verified.' }, { status: 400 });
  const isComment = body.purpose === 'comment';
  if (isComment && resourceType !== 'image') return Response.json({ error: 'Comment attachments must be images.' }, { status: 400 });
  try {
    const limit = await consumeAuthAttempt(request, `social-media-confirm:${userId}`);
    if (!limit.allowed) return Response.json({ error: 'Too many upload confirmations. Please try again later.' }, { status: 429 });
    const asset = await verifySocialAsset(publicId, resourceType, userId);
    const allowedFormat = resourceType === 'image' ? (isComment ? ['jpg', 'jpeg', 'png', 'webp', 'gif'] : ['jpg', 'jpeg', 'png', 'webp']).includes(asset?.format ?? '') : ['mp4', 'webm'].includes(asset?.format ?? '');
    const maxBytes = isComment ? 5 * 1024 * 1024 : resourceType === 'video' ? 50 * 1024 * 1024 : 10 * 1024 * 1024;
    if (!asset || asset.bytes < 1 || asset.bytes > maxBytes || !allowedFormat || (resourceType === 'video' && (asset.duration === null || asset.duration > 90))) return Response.json({ error: 'The uploaded file could not be verified or exceeds the media limits.' }, { status: 400 });
    return Response.json({ mediaUrl: asset.secureUrl, resourceType, bytes: asset.bytes, duration: asset.duration }, { headers: { 'cache-control': 'no-store' } });
  } catch { return Response.json({ error: 'Uploaded media could not be verified.' }, { status: 503 }); }
}
