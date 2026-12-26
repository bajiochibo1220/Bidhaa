export type SocialMediaResourceType = 'image' | 'video' | 'raw';

interface ConfirmedSocialAsset {
  readonly mediaUrl: string;
  readonly resourceType: SocialMediaResourceType;
}

export function getCloudinaryImageDeliveryUrl(source: string, size: number): string {
  if (!Number.isSafeInteger(size) || size < 1) return source;

  try {
    const url = new URL(source);
    if (url.protocol !== 'https:' || (url.hostname !== 'res.cloudinary.com' && !url.hostname.endsWith('.res.cloudinary.com'))) return source;
    const uploadMarker = '/image/upload/';
    const uploadIndex = url.pathname.indexOf(uploadMarker);
    if (uploadIndex < 0) return source;

    const remainder = url.pathname.slice(uploadIndex + uploadMarker.length);
    const firstSegment = remainder.split('/')[0] ?? '';
    if (firstSegment.includes(',') || /^(?:f|q|w|h|c|g|dpr|e|fl|t)_/u.test(firstSegment)) return source;

    const transformation = `f_auto,q_auto:eco,w_${size},h_${size},c_limit`;
    url.pathname = `${url.pathname.slice(0, uploadIndex + uploadMarker.length)}${transformation}/${remainder}`;
    return url.toString();
  } catch {
    return source;
  }
}

export async function confirmSocialAsset({
  publicId,
  resourceType,
  purpose,
}: {
  readonly publicId: string;
  readonly resourceType: SocialMediaResourceType;
  readonly purpose?: 'comment';
}): Promise<ConfirmedSocialAsset> {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const response = await fetch('/api/feed/media/confirm', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ publicId, resourceType, ...(purpose ? { purpose } : {}) }),
    });
    const result = await response.json() as { mediaUrl?: string; resourceType?: SocialMediaResourceType; error?: string; code?: string };
    if (response.ok && result.mediaUrl && result.resourceType) return { mediaUrl: result.mediaUrl, resourceType: result.resourceType };
    if (response.status !== 503 || result.code !== 'MEDIA_PROCESSING' || attempt === 2) {
      throw new Error(result.error ?? 'The uploaded file could not be verified.');
    }
    await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)));
  }
  throw new Error('The uploaded file could not be verified.');
}
