export type SessionRole = 'public' | 'provider' | 'admin' | 'compliance';

export interface SignedSessionClaims {
  readonly subjectId: string;
  readonly sessionId: string;
  readonly role: SessionRole;
  readonly issuedAt: number;
  readonly expiresAt: number;
}

const SESSION_ISSUER = 'bidhaalink';
const SESSION_COOKIE_NAME = 'bidhaalink_session';
const SESSION_ROLES: readonly SessionRole[] = Object.freeze(['public', 'provider', 'admin', 'compliance']);
const encoder = new TextEncoder();

function encodeBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/u, '');
}

function decodeBase64Url(value: string): Uint8Array {
  if (!/^[A-Za-z0-9_-]+$/u.test(value)) throw new TypeError('Invalid session token encoding');
  const normalized = value.replaceAll('-', '+').replaceAll('_', '/');
  const binary = atob(normalized + '='.repeat((4 - normalized.length % 4) % 4));
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  const buffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(buffer).set(bytes);
  return buffer;
}

async function hmacKey(secret: string, usage: KeyUsage[]): Promise<CryptoKey> {
  if (secret.length < 32) throw new TypeError('AUTH_SECRET must contain at least 32 characters');
  return crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, usage);
}

export async function signSessionToken(input: {
  readonly subjectId: string;
  readonly sessionId: string;
  readonly role: SessionRole;
  readonly expiresAt: number;
}, secret: string, now = Date.now()): Promise<string> {
  if (!input.subjectId.trim() || !input.sessionId.trim() || !SESSION_ROLES.includes(input.role)) {
    throw new TypeError('A valid subject, session id and role are required');
  }
  if (!Number.isSafeInteger(input.expiresAt) || input.expiresAt <= now) throw new TypeError('Session expiry must be in the future');
  const payload = encodeBase64Url(encoder.encode(JSON.stringify({
    iss: SESSION_ISSUER,
    sub: input.subjectId,
    sid: input.sessionId,
    role: input.role,
    iat: now,
    exp: input.expiresAt,
  })));
  const key = await hmacKey(secret, ['sign']);
  const signature = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(payload)));
  return `${payload}.${encodeBase64Url(signature)}`;
}

export async function verifySessionToken(token: string, secret: string, now = Date.now()): Promise<SignedSessionClaims | null> {
  if (token.length > 4096) return null;
  const [payload, signature, extra] = token.split('.');
  if (!payload || !signature || extra !== undefined) return null;
  try {
    const key = await hmacKey(secret, ['verify']);
    const valid = await crypto.subtle.verify('HMAC', key, toArrayBuffer(decodeBase64Url(signature)), toArrayBuffer(encoder.encode(payload)));
    if (!valid) return null;
    const claims: unknown = JSON.parse(new TextDecoder().decode(decodeBase64Url(payload)));
    if (typeof claims !== 'object' || claims === null) return null;
    if (!('iss' in claims && claims.iss === SESSION_ISSUER && 'sub' in claims && typeof claims.sub === 'string' && claims.sub.trim() && 'sid' in claims && typeof claims.sid === 'string' && claims.sid.trim() && 'role' in claims && typeof claims.role === 'string' && SESSION_ROLES.includes(claims.role as SessionRole) && 'iat' in claims && typeof claims.iat === 'number' && Number.isSafeInteger(claims.iat) && 'exp' in claims && typeof claims.exp === 'number' && Number.isSafeInteger(claims.exp))) return null;
    if (claims.exp <= now || claims.iat > now + 30_000 || claims.exp <= claims.iat) return null;
    return Object.freeze({ subjectId: claims.sub, sessionId: claims.sid, role: claims.role as SessionRole, issuedAt: claims.iat, expiresAt: claims.exp });
  } catch {
    return null;
  }
}

export function readSessionCookie(request: Request): string | null {
  const cookieHeader = request.headers.get('cookie');
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(';')) {
    const separator = part.indexOf('=');
    if (separator < 0 || part.slice(0, separator).trim() !== SESSION_COOKIE_NAME) continue;
    const value = part.slice(separator + 1).trim();
    return value || null;
  }
  return null;
}

export function serializeSessionCookie(token: string, options: { readonly secure: boolean; readonly maxAgeSeconds: number }): string {
  const secure = options.secure ? '; Secure' : '';
  const maxAge = Math.max(0, Math.floor(options.maxAgeSeconds));
  return `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

export function clearSessionCookie(secure: boolean): string {
  return serializeSessionCookie('', { secure, maxAgeSeconds: 0 });
}

export { SESSION_COOKIE_NAME };
