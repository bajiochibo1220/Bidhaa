import { randomUUID } from 'node:crypto';
import { hashPassword, validatePassword } from '@bidhaalink/security';
import {
  authDatabase, authJson, authSecret, consumeAuthAttempt, createVerificationCode,
  deliverVerification, hashVerificationCode, normalizeEmail, normalizeKenyanPhone,
} from '../_runtime';

export async function POST(request: Request): Promise<Response> {
  try {
    const body: unknown = await request.json();
    if (typeof body !== 'object' || body === null) return authJson({ error: 'Enter your details to continue.' }, 400);
    const data = body as Record<string, unknown>;
    const fullName = typeof data.fullName === 'string' ? data.fullName.trim() : '';
    const phone = normalizeKenyanPhone(data.phone);
    const email = normalizeEmail(data.email);
    const password = typeof data.password === 'string' ? data.password : '';
    if (fullName.length < 2 || fullName.length > 100 || !phone || !password || (typeof data.email === 'string' && data.email.trim() && !email)) return authJson({ error: 'Enter your name, a valid Kenyan phone number, a valid email if you add one, and a password.' }, 400);
    if (data.consent !== true || typeof data.consentVersion !== 'string' || data.consentVersion.length > 40) return authJson({ error: 'Accept the terms and privacy notice to create your account.' }, 400);
    const passwordError = validatePassword(password);
    if (passwordError) return authJson({ error: passwordError }, 400);
    const limited = await consumeAuthAttempt(request, phone);
    if (!limited.allowed) return authJson({ error: 'Too many attempts. Please try again later.' }, 429, { 'retry-after': String(limited.retryAfterSeconds) });

    const database = authDatabase();
    const accountId = randomUUID();
    const challengeId = randomUUID();
    const code = createVerificationCode();
    const destination = phone;
    const channel = 'sms';
    // Do not reveal whether an account already exists.
    const existing = await database.platformAccount.findFirst({ where: { OR: [{ phoneE164: phone }, ...(email ? [{ email }] : [])] }, select: { id: true } });
    if (existing) return authJson({ message: 'If these details can be used, a verification code will be sent shortly.' }, 202);
    if (!process.env.AUTH_VERIFICATION_WEBHOOK_URL || !process.env.AUTH_VERIFICATION_WEBHOOK_SECRET) {
      return authJson({ error: 'Account verification delivery is not configured yet.', code: 'AUTH_DELIVERY_UNCONFIGURED' }, 503);
    }
    const passwordHash = await hashPassword(password);
    await database.platformAccount.create({
      data: {
        id: accountId, fullName, phoneE164: phone, ...(email ? { email } : {}),
        roles: ['public'], status: 'pending_verification', consentVersion: data.consentVersion,
        consentedAt: new Date(), passwordCredential: { create: { passwordHash } },
        verificationChallenges: { create: {
          id: challengeId, channel, destination, codeHash: hashVerificationCode(challengeId, code),
          expiresAt: new Date(Date.now() + 10 * 60_000),
        } },
      },
    });
    const sent = await deliverVerification({ channel, destination, code });
    if (!sent) {
      await database.platformAccount.delete({ where: { id: accountId } });
      return authJson({ error: 'We could not send a verification code. Please try again later.', code: 'AUTH_DELIVERY_FAILED' }, 503);
    }
    return authJson({ message: 'Check your phone for a verification code.', challengeId }, 202);
  } catch (error) {
    const message = error instanceof Error ? error.message : '';
    const status = message.includes('UNCONFIGURED') ? 503 : 500;
    return authJson({ error: status === 503 ? 'Account services are not configured yet.' : 'We could not create your account. Please try again.' }, status);
  }
}
