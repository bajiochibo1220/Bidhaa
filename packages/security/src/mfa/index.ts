import { createCipheriv, createDecipheriv, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

export function createTotpSecret(): string { return encodeBase32(randomBytes(20)); }

function encodeBase32(input: Uint8Array): string {
  let bits = 0; let value = 0; let output = '';
  for (const byte of input) {
    value = (value << 8) | byte; bits += 8;
    while (bits >= 5) { output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31]; bits -= 5; }
  }
  if (bits) output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  return output;
}

function decodeBase32(value: string): Buffer {
  const normalized = value.toUpperCase().replace(/=+$/u, '');
  if (!normalized || /[^A-Z2-7]/u.test(normalized)) throw new TypeError('Invalid TOTP secret');
  let bits = 0; let buffer = 0; const bytes: number[] = [];
  for (const character of normalized) {
    buffer = (buffer << 5) | BASE32_ALPHABET.indexOf(character); bits += 5;
    if (bits >= 8) { bytes.push((buffer >>> (bits - 8)) & 255); bits -= 8; }
  }
  return Buffer.from(bytes);
}

function totpAt(secret: string, counter: number): string {
  const counterBytes = Buffer.alloc(8);
  counterBytes.writeUInt32BE(Math.floor(counter / 0x1_0000_0000), 0);
  counterBytes.writeUInt32BE(counter >>> 0, 4);
  const digest = createHmac('sha1', decodeBase32(secret)).update(counterBytes).digest();
  const offset = digest[digest.length - 1]! & 0x0f;
  const binary = ((digest[offset]! & 0x7f) << 24) | (digest[offset + 1]! << 16) | (digest[offset + 2]! << 8) | digest[offset + 3]!;
  return String(binary % 1_000_000).padStart(6, '0');
}

export function verifyTotpCode(secret: string, code: string, now = Date.now(), window = 1): boolean {
  if (!/^\d{6}$/u.test(code) || !Number.isSafeInteger(now) || !Number.isInteger(window) || window < 0 || window > 2) return false;
  const counter = Math.floor(now / 30_000);
  const supplied = Buffer.from(code);
  for (let offset = -window; offset <= window; offset += 1) {
    const expected = Buffer.from(totpAt(secret, counter + offset));
    if (timingSafeEqual(supplied, expected)) return true;
  }
  return false;
}

function encryptionKey(secret: string): Buffer {
  if (secret.length < 32) throw new TypeError('AUTH_SECRET must contain at least 32 characters');
  return createHmac('sha256', secret).update('bidhaalink:totp:v1').digest();
}

export function encryptTotpSecret(totpSecret: string, authSecret: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', encryptionKey(authSecret), iv);
  const encrypted = Buffer.concat([cipher.update(totpSecret, 'utf8'), cipher.final()]);
  return [iv, cipher.getAuthTag(), encrypted].map((part) => part.toString('base64url')).join('.');
}

export function decryptTotpSecret(value: string, authSecret: string): string {
  const [ivText, tagText, encryptedText, extra] = value.split('.');
  if (!ivText || !tagText || !encryptedText || extra !== undefined) throw new TypeError('Invalid encrypted TOTP secret');
  const decipher = createDecipheriv('aes-256-gcm', encryptionKey(authSecret), Buffer.from(ivText, 'base64url'));
  decipher.setAuthTag(Buffer.from(tagText, 'base64url'));
  return Buffer.concat([decipher.update(Buffer.from(encryptedText, 'base64url')), decipher.final()]).toString('utf8');
}
