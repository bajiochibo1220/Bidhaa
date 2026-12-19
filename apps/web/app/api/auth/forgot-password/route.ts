import { randomUUID } from 'node:crypto';
import {
  authDatabase, authJson, consumeAuthAttempt, createVerificationCode, deliverVerification,
  hashVerificationCode, normalizeEmail, normalizeKenyanPhone,
} from '../_runtime';

const GENERIC_RESPONSE = { message: 'If an active account matches those details, a reset code will be sent shortly.' };

export async function POST(request: Request): Promise<Response> {
  try {
    const body: unknown = await request.json();
    const identifier = typeof body === 'object' && body !== null && 'identifier' in body && typeof body.identifier === 'string' ? body.identifier.trim() : '';
    if (!identifier || identifier.length > 254) return authJson({ error: 'Enter the phone number or email on your account.' }, 400);
    const limited = await consumeAuthAttempt(request, `reset:${identifier}`);
    if (!limited.allowed) return authJson({ error: 'Too many attempts. Please try again later.' }, 429, { 'retry-after': String(limited.retryAfterSeconds) });
    const phone = normalizeKenyanPhone(identifier);
    const email = normalizeEmail(identifier);
    if (!phone && !email) return authJson(GENERIC_RESPONSE, 202);
    const database = authDatabase();
    const account = await database.platformAccount.findFirst({ where: { ...(phone ? { phoneE164: phone } : { email: email! }), status: 'active' }, select: { id: true, phoneE164: true, email: true } });
    if (!account || (!process.env.AUTH_VERIFICATION_WEBHOOK_URL || !process.env.AUTH_VERIFICATION_WEBHOOK_SECRET)) return authJson(GENERIC_RESPONSE, 202);
    const destination = email ? account.email : account.phoneE164;
    if (!destination) return authJson(GENERIC_RESPONSE, 202);
    const code = createVerificationCode();
    const id = randomUUID();
    await database.accountVerificationChallenge.create({ data: {
      id, accountId: account.id, channel: email ? 'email' : 'sms', purpose: 'password_reset', destination,
      codeHash: hashVerificationCode(id, code), expiresAt: new Date(Date.now() + 10 * 60_000),
    } });
    const sent = await deliverVerification({ channel: email ? 'email' : 'sms', destination, code });
    if (!sent) await database.accountVerificationChallenge.deleteMany({ where: { id } });
    return authJson(GENERIC_RESPONSE, 202);
  } catch {
    return authJson({ error: 'Password reset is temporarily unavailable.' }, 503);
  }
}
