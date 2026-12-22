import { randomUUID } from 'node:crypto';
import { hashPassword, serializeSessionCookie, signSessionToken, validatePassword } from '@bidhaalink/security';
import {
  AUTH_SESSION_HOURS, authDatabase, authJson, authSecret, consumeAuthAttempt, createVerificationCode,
  deliverVerification, hashVerificationCode, normalizeEmail, normalizeKenyanPhone,
} from '../_runtime';
import { isPreviewSignupWithoutSmsEnabled } from '../_signup-mode';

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
    const consentVersion = data.consentVersion;
    const passwordError = validatePassword(password);
    if (passwordError) return authJson({ error: passwordError }, 400);
    const limited = await consumeAuthAttempt(request, phone);
    if (!limited.allowed) return authJson({ error: 'Too many attempts. Please try again later.' }, 429, { 'retry-after': String(limited.retryAfterSeconds) });

    const database = authDatabase();
    const accountId = randomUUID();
    // Do not reveal whether an account already exists.
    const existing = await database.platformAccount.findFirst({ where: { OR: [{ phoneE164: phone }, ...(email ? [{ email }] : [])] }, select: { id: true } });
    if (existing) return authJson({ message: 'If these details can be used, a verification code will be sent shortly.' }, 202);
    if (isPreviewSignupWithoutSmsEnabled()) {
      const passwordHash = await hashPassword(password);
      const now = new Date();
      const expiresAt = new Date(now.getTime() + AUTH_SESSION_HOURS * 60 * 60_000);
      const sessionId = randomUUID();
      const token = await signSessionToken({ subjectId: accountId, sessionId, role: 'public', expiresAt: expiresAt.getTime() }, authSecret());
      const account = await database.$transaction(async (transaction) => {
        const created = await transaction.platformAccount.create({
          data: {
            id: accountId, fullName, phoneE164: phone, ...(email ? { email } : {}),
            roles: ['public'], status: 'active', consentVersion,
            consentedAt: now, passwordCredential: { create: { passwordHash } },
          },
          select: { id: true, fullName: true, email: true, phoneE164: true },
        });
        await transaction.authSession.create({ data: { id: sessionId, accountId, role: 'public', expiresAt } });
        return created;
      });
      const response = authJson({ user: account, previewNoSms: true });
      response.headers.append('set-cookie', serializeSessionCookie(token, { secure: process.env.NODE_ENV === 'production', maxAgeSeconds: AUTH_SESSION_HOURS * 3600 }));
      return response;
    }
    const challengeId = randomUUID();
    const code = createVerificationCode();
    const destination = phone;
    const channel = 'sms';
    if (!process.env.AUTH_VERIFICATION_WEBHOOK_URL || !process.env.AUTH_VERIFICATION_WEBHOOK_SECRET) {
      return authJson({ error: 'Account verification delivery is not configured yet.', code: 'AUTH_DELIVERY_UNCONFIGURED' }, 503);
    }
    const passwordHash = await hashPassword(password);
    await database.platformAccount.create({
      data: {
        id: accountId, fullName, phoneE164: phone, ...(email ? { email } : {}),
        roles: ['public'], status: 'pending_verification', consentVersion,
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
