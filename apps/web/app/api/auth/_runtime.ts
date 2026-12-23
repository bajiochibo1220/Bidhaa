import { createHmac, randomBytes, randomInt, randomUUID, timingSafeEqual } from 'node:crypto';
import { createDatabaseClient } from '@bidhaalink/database';

type DatabaseClient = ReturnType<typeof createDatabaseClient>;
type AuthGlobal = typeof globalThis & { bidhaaLinkAuthDatabase?: DatabaseClient; bidhaaLinkDevelopmentAuthSecret?: string };
const runtime = globalThis as AuthGlobal;

export function authDatabase(): DatabaseClient {
  if (!process.env.DATABASE_URL) throw new Error('AUTH_DATABASE_UNCONFIGURED');
  runtime.bidhaaLinkAuthDatabase ??= createDatabaseClient();
  return runtime.bidhaaLinkAuthDatabase;
}

export function authJson(value: unknown, status = 200, headers?: HeadersInit): Response {
  return Response.json(value, { status, ...(headers ? { headers } : {}) });
}

export function authSecret(): string {
  const value = process.env.AUTH_SECRET?.trim();
  if (value && value.length >= 32) return value;
  if (process.env.NODE_ENV === 'development' && process.env.AUTH_PREVIEW_NO_SMS === 'true' && !process.env.VERCEL_ENV) {
    runtime.bidhaaLinkDevelopmentAuthSecret ??= randomBytes(32).toString('base64url');
    return runtime.bidhaaLinkDevelopmentAuthSecret;
  }
  throw new Error('AUTH_UNCONFIGURED');
}

export function authRuntimeStatus(): {
  readonly databaseConfigured: boolean;
  readonly authSecretConfigured: boolean;
  readonly noSmsTestEnabled: boolean;
  readonly previewEnvironment: boolean;
} {
  const configuredSecret = process.env.AUTH_SECRET?.trim();
  return {
    databaseConfigured: Boolean(process.env.DATABASE_URL?.trim()),
    authSecretConfigured: Boolean(configuredSecret && configuredSecret.length >= 32),
    noSmsTestEnabled: process.env.AUTH_PREVIEW_NO_SMS === 'true' && (
      process.env.VERCEL_ENV === 'preview'
      || process.env.VERCEL_ENV === 'production'
      || (process.env.NODE_ENV === 'development' && !process.env.VERCEL_ENV)
    ),
    previewEnvironment: process.env.VERCEL_ENV === 'preview',
  };
}

export function createVerificationCode(): string {
  return String(randomInt(0, 1_000_000)).padStart(6, '0');
}

export function hashVerificationCode(challengeId: string, code: string, secret = authSecret()): string {
  return createHmac('sha256', secret).update(`${challengeId}:${code}`).digest('hex');
}

export function isVerificationCodeValid(challengeId: string, code: string, expectedHash: string): boolean {
  const actual = Buffer.from(hashVerificationCode(challengeId, code), 'hex');
  const expected = Buffer.from(expectedHash, 'hex');
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function normalizeEmail(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const email = value.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email)) return null;
  return email;
}

export function normalizeKenyanPhone(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const digits = value.replace(/[\s()-]/gu, '');
  const phone = digits.startsWith('0') ? `+254${digits.slice(1)}` : digits.startsWith('254') ? `+${digits}` : digits;
  return /^\+254[17]\d{8}$/u.test(phone) ? phone : null;
}

function callerAddress(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  const address = request.headers.get('x-real-ip')?.trim() || forwarded || 'unknown';
  return createHmac('sha256', authSecret()).update(address).digest('hex');
}

export async function consumeAuthAttempt(request: Request, subject: string): Promise<{ readonly allowed: boolean; readonly retryAfterSeconds: number }> {
  const database = authDatabase();
  const secret = authSecret();
  const subjectHash = createHmac('sha256', secret).update(subject.trim().toLowerCase()).digest('hex');
  const addressHash = callerAddress(request);
  const id = randomUUID();
  const rows = await database.$queryRaw<readonly { attempts: number; blockedUntil: Date | null }[]>`
    INSERT INTO "AuthAttemptWindow" ("id", "subjectHash", "addressHash", "attempts", "windowStart")
    VALUES (${id}, ${subjectHash}, ${addressHash}, 1, CURRENT_TIMESTAMP)
    ON CONFLICT ("subjectHash", "addressHash") DO UPDATE SET
      "attempts" = CASE WHEN "AuthAttemptWindow"."windowStart" < CURRENT_TIMESTAMP - INTERVAL '15 minutes' THEN 1 ELSE "AuthAttemptWindow"."attempts" + 1 END,
      "blockedUntil" = CASE
        WHEN "AuthAttemptWindow"."windowStart" < CURRENT_TIMESTAMP - INTERVAL '15 minutes' THEN NULL
        WHEN "AuthAttemptWindow"."attempts" + 1 >= 6 THEN CURRENT_TIMESTAMP + INTERVAL '15 minutes'
        ELSE "AuthAttemptWindow"."blockedUntil"
      END,
      "windowStart" = CASE WHEN "AuthAttemptWindow"."windowStart" < CURRENT_TIMESTAMP - INTERVAL '15 minutes' THEN CURRENT_TIMESTAMP ELSE "AuthAttemptWindow"."windowStart" END
    RETURNING "attempts", "blockedUntil"
  `;
  const row = rows[0];
  const remaining = row?.blockedUntil ? Math.max(1, Math.ceil((row.blockedUntil.getTime() - Date.now()) / 1000)) : 0;
  return Object.freeze({ allowed: remaining === 0, retryAfterSeconds: remaining });
}

export async function deliverVerification(input: { readonly channel: 'email' | 'sms'; readonly destination: string; readonly code: string }): Promise<boolean> {
  const endpoint = process.env.AUTH_VERIFICATION_WEBHOOK_URL?.trim();
  const token = process.env.AUTH_VERIFICATION_WEBHOOK_SECRET?.trim();
  if (!endpoint || !token) return false;
  let url: URL;
  try { url = new URL(endpoint); } catch { return false; }
  const localDevelopment = process.env.NODE_ENV !== 'production' && ['localhost', '127.0.0.1'].includes(url.hostname);
  if (url.protocol !== 'https:' && !localDevelopment) return false;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify({ event: 'bidhaalink.account.verify', channel: input.channel, destination: input.destination, code: input.code, expiresInSeconds: 600 }),
      signal: AbortSignal.timeout(5_000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export const AUTH_SESSION_HOURS = 8;
export const AUTH_CHALLENGE_MINUTES = 10;
export const AUTH_ACCOUNT_ROLES = Object.freeze(['public'] as const);
