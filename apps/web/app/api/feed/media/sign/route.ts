import { randomUUID } from 'node:crypto';
import { consumeAuthAttempt } from '../../../auth/_runtime';
import { cloudinarySettings, signUploadParameters } from '../../../business-applications/documents/_cloudinary';

export async function POST(request: Request): Promise<Response> {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  const role = request.headers.get('x-bidhaalink-role')?.trim();
  if (!userId || !['public', 'provider'].includes(role ?? '')) return Response.json({ error: 'Sign in to upload post media.' }, { status: 401 });
  let body: { contentType?: unknown; size?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'File details are invalid.' }, { status: 400 }); }
  const contentType = typeof body.contentType === 'string' ? body.contentType : '';
  const size = typeof body.size === 'number' ? body.size : 0;
  const resourceType = contentType.startsWith('image/') && ['image/jpeg', 'image/png', 'image/webp'].includes(contentType) ? 'image' : ['video/mp4', 'video/webm'].includes(contentType) ? 'video' : null;
  const maxBytes = resourceType === 'video' ? 50 * 1024 * 1024 : 10 * 1024 * 1024;
  if (!resourceType || !Number.isSafeInteger(size) || size < 1 || size > maxBytes) return Response.json({ error: 'Choose a JPEG, PNG, WebP image up to 10 MB or an MP4/WebM video up to 50 MB.' }, { status: 400 });
  const settings = cloudinarySettings();
  if (!settings) return Response.json({ error: 'Social media storage is not configured yet.', code: 'MEDIA_STORAGE_UNCONFIGURED' }, { status: 503 });
  try {
    const limit = await consumeAuthAttempt(request, `social-media-upload:${userId}`);
    if (!limit.allowed) return Response.json({ error: 'Too many uploads. Please try again later.' }, { status: 429, headers: { 'retry-after': String(limit.retryAfterSeconds) } });
    const timestamp = String(Math.floor(Date.now() / 1000));
    const publicId = `bidhaalink_social_${userId}_${randomUUID()}`;
    const parameters = { folder: 'bidhaalink/social', public_id: publicId, timestamp };
    return Response.json({ uploadUrl: `https://api.cloudinary.com/v1_1/${encodeURIComponent(settings.cloudName)}/${resourceType}/upload`, apiKey: settings.apiKey, signature: signUploadParameters(parameters, settings.apiSecret), resourceType, publicId, parameters }, { headers: { 'cache-control': 'no-store' } });
  } catch { return Response.json({ error: 'Upload could not be prepared. Please try again.' }, { status: 503 }); }
}
