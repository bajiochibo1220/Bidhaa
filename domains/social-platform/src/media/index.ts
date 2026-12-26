export const SOCIAL_MEDIA_EXTENSIONS = Object.freeze({
  photo: Object.freeze(['jpg', 'jpeg', 'png', 'webp', 'gif'] as const),
  video: Object.freeze(['mp4', 'webm', 'mov'] as const),
  audio: Object.freeze(['mp3', 'wav', 'm4a', 'aac', 'ogg'] as const),
  file: Object.freeze(['pdf', 'txt', 'csv', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'rtf'] as const),
});

export const SOCIAL_MEDIA_LIMITS = Object.freeze({
  imageBytes: 20 * 1024 * 1024,
  videoBytes: 500 * 1024 * 1024,
  videoSeconds: 8 * 60 * 60,
  audioBytes: 100 * 1024 * 1024,
  audioSeconds: 5 * 60,
  documentBytes: 50 * 1024 * 1024,
  commentImageBytes: 20 * 1024 * 1024,
  commentDocumentBytes: 50 * 1024 * 1024,
});

export type SocialMediaKind = keyof typeof SOCIAL_MEDIA_EXTENSIONS;

export function getSocialMediaKind(extension: string): SocialMediaKind | null {
  const normalized = extension.trim().toLowerCase().replace(/^\./u, '');
  return (Object.keys(SOCIAL_MEDIA_EXTENSIONS) as SocialMediaKind[])
    .find((kind) => (SOCIAL_MEDIA_EXTENSIONS[kind] as readonly string[]).includes(normalized)) ?? null;
}

export function socialPostFormatFromUpload(resourceType: string, extension: string): SocialMediaKind | null {
  const kind = getSocialMediaKind(extension);
  if (!kind) return null;
  if (kind === 'photo' && resourceType === 'image') return kind;
  if ((kind === 'video' || kind === 'audio') && resourceType === 'video') return kind;
  if (kind === 'file' && resourceType === 'raw') return kind;
  return null;
}
