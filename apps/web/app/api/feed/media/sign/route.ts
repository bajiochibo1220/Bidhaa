import { randomUUID } from 'node:crypto';
import { getSocialMediaKind, SOCIAL_MEDIA_LIMITS } from '../../../../../../../domains/social-platform/src/media/index.ts';
import { consumeAuthAttempt } from '../../../auth/_runtime';
import { cloudinarySettings, signUploadParameters } from '../../../business-applications/documents/_cloudinary';
import { resolveFeedActor } from '../../_auth';

export async function POST(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Sign in to upload post media.' }, { status: 401 });
  const userId = actor.userId;
  let body: { contentType?: unknown; fileName?: unknown; size?: unknown; purpose?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'File details are invalid.' }, { status: 400 }); }
  const contentType = typeof body.contentType === 'string' ? body.contentType : '';
  const fileName = typeof body.fileName === 'string' ? body.fileName.slice(0, 255) : '';
  const extension = fileName.match(/\.([a-z0-9]+)$/iu)?.[1]?.toLowerCase() ?? '';
  const size = typeof body.size === 'number' ? body.size : 0;
  if (body.purpose !== undefined && body.purpose !== 'comment') return Response.json({ error: 'Upload purpose is invalid.' }, { status: 400 });
  const isComment = body.purpose === 'comment';
  const kind = getSocialMediaKind(extension) ?? (['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(contentType) ? 'photo'
    : ['video/mp4', 'video/webm', 'video/quicktime'].includes(contentType) ? 'video'
      : ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/x-wav', 'audio/mp4', 'audio/aac', 'audio/ogg'].includes(contentType) ? 'audio' : null);
  const resourceType = (kind === 'photo' || (isComment && ['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(contentType))) && contentType.startsWith('image/') ? 'image'
    : !isComment && kind === 'video' && contentType.startsWith('video/') ? 'video'
      : !isComment && kind === 'audio' && contentType.startsWith('audio/') ? 'video'
        : kind === 'file' ? 'raw' : null;
  const maxBytes = isComment && resourceType === 'image' ? SOCIAL_MEDIA_LIMITS.commentImageBytes
    : isComment && resourceType === 'raw' ? SOCIAL_MEDIA_LIMITS.commentDocumentBytes
      : resourceType === 'raw' ? SOCIAL_MEDIA_LIMITS.documentBytes : kind === 'audio' ? SOCIAL_MEDIA_LIMITS.audioBytes : resourceType === 'video' ? SOCIAL_MEDIA_LIMITS.videoBytes : SOCIAL_MEDIA_LIMITS.imageBytes;
  if (!resourceType) return Response.json({ error: 'This file type is not supported. Choose a supported photo, video, audio file or document.' }, { status: 400 });
  if (!Number.isSafeInteger(size) || size < 1 || size > maxBytes) {
    const maxMb = Math.floor(maxBytes / (1024 * 1024));
    return Response.json({ error: `This ${kind === 'file' ? 'document' : kind ?? 'file'} is larger than the ${maxMb} MB upload limit.` }, { status: 400 });
  }
  const settings = cloudinarySettings();
  if (!settings) return Response.json({ error: 'Social media storage is not configured yet.', code: 'MEDIA_STORAGE_UNCONFIGURED' }, { status: 503 });
  try {
    const limit = await consumeAuthAttempt(request, `social-media-upload:${userId}`);
    if (!limit.allowed) return Response.json({ error: 'Too many uploads. Please try again later.' }, { status: 429, headers: { 'retry-after': String(limit.retryAfterSeconds) } });
    const timestamp = String(Math.floor(Date.now() / 1000));
    const publicId = `bidhaalink/social/bidhaalink_social_${userId}_${randomUUID()}`;
    const parameters = { public_id: publicId, timestamp };
    return Response.json({ uploadUrl: `https://api.cloudinary.com/v1_1/${encodeURIComponent(settings.cloudName)}/${resourceType}/upload`, apiKey: settings.apiKey, signature: signUploadParameters(parameters, settings.apiSecret), resourceType, publicId, parameters }, { headers: { 'cache-control': 'no-store' } });
  } catch { return Response.json({ error: 'Upload could not be prepared. Please try again.' }, { status: 503 }); }
}
