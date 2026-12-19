import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';

function encryptionKey(): Buffer {
  const secret = process.env.HEALTH_DATA_ENCRYPTION_KEY?.trim();
  if (!secret || secret.length < 32) throw new Error('HEALTH_DATA_ENCRYPTION_KEY is not configured');
  return createHash('sha256').update(secret).digest();
}

export function encryptHealthPersonalData(value: string): string {
  const nonce = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', encryptionKey(), nonce);
  const ciphertext = Buffer.concat([cipher.update(value, 'utf8'), cipher.final()]);
  return `v1.${nonce.toString('base64url')}.${cipher.getAuthTag().toString('base64url')}.${ciphertext.toString('base64url')}`;
}

export function decryptHealthPersonalData(value: string): string {
  const [version, nonce, tag, ciphertext, extra] = value.split('.');
  if (version !== 'v1' || !nonce || !tag || !ciphertext || extra !== undefined) throw new TypeError('Encrypted health data is invalid');
  const decipher = createDecipheriv('aes-256-gcm', encryptionKey(), Buffer.from(nonce, 'base64url'));
  decipher.setAuthTag(Buffer.from(tag, 'base64url'));
  return Buffer.concat([decipher.update(Buffer.from(ciphertext, 'base64url')), decipher.final()]).toString('utf8');
}

export function getHealthAppointmentExpiry(now = new Date()): Date {
  const expiry = new Date(now);
  expiry.setDate(expiry.getDate() + 90);
  return expiry;
}
