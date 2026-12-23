import { cloudinarySettings } from '../../business-applications/documents/_cloudinary';

export async function verifySocialAsset(publicId: string, resourceType: 'image' | 'video' | 'raw', ownerId: string) {
  const settings = cloudinarySettings();
  const ownerPrefix = `bidhaalink/social/bidhaalink_social_${ownerId}_`;
  if (!settings || !publicId.startsWith(ownerPrefix) || !/^bidhaalink\/social\/bidhaalink_social_[A-Za-z0-9_-]+$/u.test(publicId)) return null;
  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(settings.cloudName)}/resources/${resourceType}/upload/${encodeURIComponent(publicId)}`;
  try {
    const response = await fetch(endpoint, { headers: { authorization: `Basic ${Buffer.from(`${settings.apiKey}:${settings.apiSecret}`).toString('base64')}` }, signal: AbortSignal.timeout(5_000), cache: 'no-store' });
    if (!response.ok) return null;
    const value: unknown = await response.json();
    if (typeof value !== 'object' || value === null || !('public_id' in value && value.public_id === publicId && 'resource_type' in value && value.resource_type === resourceType && 'secure_url' in value && typeof value.secure_url === 'string' && 'bytes' in value && typeof value.bytes === 'number' && 'format' in value && typeof value.format === 'string')) return null;
    const secureUrl = new URL(value.secure_url);
    if (secureUrl.protocol !== 'https:' || !(secureUrl.hostname === 'cloudinary.com' || secureUrl.hostname.endsWith('.cloudinary.com'))) return null;
    const duration = 'duration' in value && typeof value.duration === 'number' ? value.duration : null;
    return { secureUrl: secureUrl.toString(), bytes: value.bytes, format: value.format.toLowerCase(), duration };
  } catch { return null; }
}
