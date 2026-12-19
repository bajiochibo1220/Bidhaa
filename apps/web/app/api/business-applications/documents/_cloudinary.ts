import { createHash } from 'node:crypto';

export function cloudinarySettings(): { cloudName: string; apiKey: string; apiSecret: string } | null {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();
  return cloudName && apiKey && apiSecret ? { cloudName, apiKey, apiSecret } : null;
}

export function signUploadParameters(parameters: Readonly<Record<string, string>>, apiSecret: string): string {
  const canonical = Object.keys(parameters).sort().map((key) => `${key}=${parameters[key]}`).join('&');
  return createHash('sha1').update(`${canonical}${apiSecret}`).digest('hex');
}

export function signedPrivateDownloadUrl(settings: { cloudName: string; apiKey: string; apiSecret: string }, resourceType: 'image' | 'raw', publicId: string, format: string, now = Date.now()): string {
  const timestamp = String(Math.floor(now / 1000));
  const expiresAt = String(Math.floor(now / 1000) + 300);
  const parameters = { attachment: 'true', expires_at: expiresAt, format, public_id: publicId, timestamp, type: 'authenticated' };
  const signature = signUploadParameters(parameters, settings.apiSecret);
  const url = new URL(`https://api.cloudinary.com/v1_1/${encodeURIComponent(settings.cloudName)}/${resourceType}/download`);
  for (const [key, value] of Object.entries(parameters)) url.searchParams.set(key, value);
  url.searchParams.set('api_key', settings.apiKey); url.searchParams.set('signature', signature);
  return url.toString();
}

export async function verifyUploadedAsset(settings: { cloudName: string; apiKey: string; apiSecret: string }, resourceType: 'image' | 'raw', publicId: string, ownerId: string): Promise<{ readonly bytes: number; readonly format: string } | null> {
  if (!publicId.startsWith(`bidhaalink_verification_${ownerId}_`) || !/^[A-Za-z0-9_-]+$/u.test(publicId)) return null;
  const url = `https://api.cloudinary.com/v1_1/${encodeURIComponent(settings.cloudName)}/resources/${resourceType}/authenticated/${encodeURIComponent(publicId)}`;
  try {
    const response = await fetch(url, { headers: { authorization: `Basic ${Buffer.from(`${settings.apiKey}:${settings.apiSecret}`).toString('base64')}` }, signal: AbortSignal.timeout(5_000), cache: 'no-store' });
    if (!response.ok) return null;
    const asset: unknown = await response.json();
    if (typeof asset !== 'object' || asset === null || !('public_id' in asset && asset.public_id === publicId && 'type' in asset && asset.type === 'authenticated' && 'resource_type' in asset && asset.resource_type === resourceType && 'bytes' in asset && typeof asset.bytes === 'number' && 'format' in asset && typeof asset.format === 'string')) return null;
    return Object.freeze({ bytes: asset.bytes, format: asset.format.toLowerCase() });
  } catch { return null; }
}
