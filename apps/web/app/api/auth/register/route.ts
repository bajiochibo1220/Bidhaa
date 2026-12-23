import { randomUUID } from 'node:crypto';
import { hashPassword, serializeSessionCookie, signSessionToken, validatePassword, verifyPassword } from '@bidhaalink/security';
import {
  AUTH_SESSION_HOURS, authDatabase, authJson, authSecret, consumeAuthAttempt, createVerificationCode,
  deliverVerification, hashVerificationCode, normalizeEmail, normalizeKenyanPhone,
} from '../_runtime';
import { canActivatePendingAccountForTest, isTestNoSmsSignupEnabled } from '../_signup-mode';
import { parseCustomerLocation } from '../../../customer-location';

function createInitialUsername(fullName: string, accountId: string): string {
  const namePart = fullName.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/gu, '')
    .replace(/[^a-z0-9]+/gu, '_').replace(/^_+|_+$/gu, '').slice(0, 13) || 'member';
  return `${namePart}_${accountId.replaceAll('-', '').slice(0, 16)}`;
}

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
    if (data.consent !== true || typeof data.consentVersion !== 'string' || data.consentVersion.length > 40) return authJson({ error: 'Agree to the account data notice to create your account.' }, 400);
    const consentVersion = data.consentVersion;
    const parsedLocation = data.location === undefined ? { ok: true as const, location: null } : parseCustomerLocation(data.location);
    if (!parsedLocation.ok) return authJson({ error: parsedLocation.error }, 400);
    const passwordError = validatePassword(password);
    if (passwordError) return authJson({ error: passwordError }, 400);
    const limited = await consumeAuthAttempt(request, phone);
    if (!limited.allowed) return authJson({ error: 'Too many attempts. Please try again later.' }, 429, { 'retry-after': String(limited.retryAfterSeconds) });

    const database = authDatabase();
    const accountId = randomUUID();
    const username = createInitialUsername(fullName, accountId);
    // Do not reveal whether an account already exists.
    const existing = await database.platformAccount.findFirst({
      where: { OR: [{ phoneE164: phone }, ...(email ? [{ email }] : [])] },
      select: {
        id: true, fullName: true, username: true, email: true, phoneE164: true,
        status: true, roles: true,
        passwordCredential: { select: { passwordHash: true } },
      },
    });
    if (existing) {
      const testMode = isTestNoSmsSignupEnabled();
      const validExistingPassword = Boolean(testMode && existing.passwordCredential && await verifyPassword(password, existing.passwordCredential.passwordHash));
      const eligibleStatus = existing.status === 'active' || canActivatePendingAccountForTest(existing.status);
      if (testMode && validExistingPassword && eligibleStatus && !existing.roles.includes('admin')) {
        if (existing.status === 'pending_verification') {
          const activated = await database.platformAccount.updateMany({ where: { id: existing.id, status: 'pending_verification' }, data: { status: 'active' } });
          if (activated.count !== 1) {
            const current = await database.platformAccount.findUnique({ where: { id: existing.id }, select: { status: true } });
            if (current?.status !== 'active') return authJson({ message: 'If these details can be used, a verification code will be sent shortly.' }, 202);
          }
        }
        const expiresAt = new Date(Date.now() + AUTH_SESSION_HOURS * 60 * 60_000);
        const sessionId = randomUUID();
        await database.authSession.create({ data: { id: sessionId, accountId: existing.id, role: 'public', expiresAt } });
        const token = await signSessionToken({ subjectId: existing.id, sessionId, role: 'public', expiresAt: expiresAt.getTime() }, authSecret());
        const response = authJson({ user: { id: existing.id, fullName: existing.fullName, username: existing.username, email: existing.email, phoneE164: existing.phoneE164 }, testNoSms: true });
        response.headers.append('set-cookie', serializeSessionCookie(token, { secure: process.env.NODE_ENV === 'production', maxAgeSeconds: AUTH_SESSION_HOURS * 3600 }));
        return response;
      }
      return authJson({ message: 'If these details can be used, a verification code will be sent shortly.' }, 202);
    }
    if (isTestNoSmsSignupEnabled()) {
      const passwordHash = await hashPassword(password);
      const now = new Date();
      const expiresAt = new Date(now.getTime() + AUTH_SESSION_HOURS * 60 * 60_000);
      const sessionId = randomUUID();
      const token = await signSessionToken({ subjectId: accountId, sessionId, role: 'public', expiresAt: expiresAt.getTime() }, authSecret());
      const account = await database.$transaction(async (transaction) => {
        const created = await transaction.platformAccount.create({
          data: {
            id: accountId, fullName, username, phoneE164: phone, ...(email ? { email } : {}),
            ...(parsedLocation.location ? parsedLocation.location : {}),
            roles: ['public'], status: 'active', consentVersion,
            consentedAt: now, passwordCredential: { create: { passwordHash } },
          },
          select: { id: true, fullName: true, username: true, email: true, phoneE164: true },
        });
        await transaction.authSession.create({ data: { id: sessionId, accountId, role: 'public', expiresAt } });
        return created;
      });
      const response = authJson({ user: account, testNoSms: true });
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
        id: accountId, fullName, username, phoneE164: phone, ...(email ? { email } : {}),
        ...(parsedLocation.location ? parsedLocation.location : {}),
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
    const code = typeof error === 'object' && error !== null && 'code' in error && typeof error.code === 'string'
      ? error.code
      : message.includes('UNCONFIGURED') ? 'UNCONFIGURED' : 'UNEXPECTED';
    console.error('Customer registration failed', { code });
    if (message === 'AUTH_DATABASE_UNCONFIGURED') {
      return authJson({ error: 'Account database is not configured yet.', code: 'AUTH_DATABASE_UNCONFIGURED' }, 503);
    }
    if (message === 'AUTH_UNCONFIGURED') {
      return authJson({ error: 'Account signing is not configured yet.', code: 'AUTH_SECRET_UNCONFIGURED' }, 503);
    }
    return authJson({ error: 'We could not create your account. Please try again.' }, 500);
  }
}
