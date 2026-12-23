import { randomUUID } from 'node:crypto';
import { serializeSessionCookie, signSessionToken, verifyPassword } from '@bidhaalink/security';
import {
  AUTH_SESSION_HOURS, authDatabase, authJson, authSecret, consumeAuthAttempt,
  normalizeEmail, normalizeKenyanPhone,
} from '../_runtime';
import { canActivatePendingAccountForTest } from '../_signup-mode';

export async function POST(request: Request): Promise<Response> {
  try {
    const body: unknown = await request.json();
    if (typeof body !== 'object' || body === null) return authJson({ error: 'Enter your phone or email and password.' }, 400);
    const data = body as Record<string, unknown>;
    const identifier = typeof data.identifier === 'string' ? data.identifier.trim() : '';
    const password = typeof data.password === 'string' ? data.password : '';
    const accountType = data.accountType === 'business' ? 'business' : 'customer';
    const phone = normalizeKenyanPhone(identifier);
    const email = normalizeEmail(identifier);
    const limited = await consumeAuthAttempt(request, identifier || 'invalid-login');
    if (!limited.allowed) return authJson({ error: 'Too many attempts. Please try again later.' }, 429, { 'retry-after': String(limited.retryAfterSeconds) });
    const database = authDatabase();
    const account = phone || email ? await database.platformAccount.findFirst({
      where: { ...(phone ? { phoneE164: phone } : { email: email! }) },
      include: { passwordCredential: true },
    }) : null;
    const valid = Boolean(account?.passwordCredential && await verifyPassword(password, account.passwordCredential.passwordHash));
    if (!valid || !account) return authJson({ error: 'Those sign-in details could not be verified. Check them and try again.' }, 401);
    if (account.status !== 'active') {
      if (!canActivatePendingAccountForTest(account.status)) return authJson({ error: 'Those sign-in details could not be verified. Check them and try again.' }, 401);
      const activation = await database.platformAccount.updateMany({ where: { id: account.id, status: 'pending_verification' }, data: { status: 'active' } });
      if (activation.count !== 1) {
        const current = await database.platformAccount.findUnique({ where: { id: account.id }, select: { status: true } });
        if (current?.status !== 'active') return authJson({ error: 'Those sign-in details could not be verified. Check them and try again.' }, 401);
      }
    }
    if (account.roles.includes('admin')) return authJson({ error: 'Use the secure administrator sign-in page.' }, 403);
    if (accountType === 'business') {
      const membership = await database.businessApplication.findFirst({ where: { ownerAccountId: account.id, status: 'approved' }, select: { id: true } });
      const healthStaff = await database.healthStaffMembership.findFirst({ where: { accountId: account.id, status: 'active' }, select: { id: true } });
      if (!membership && !healthStaff) return authJson({ error: 'No business workspace is linked to this account.' }, 403);
    }
    const now = new Date();
    const sessionDays = data.sessionDays === 60 ? 60 : data.sessionDays === 30 ? 30 : 0;
    const maxAgeSeconds = sessionDays ? sessionDays * 24 * 60 * 60 : AUTH_SESSION_HOURS * 3600;
    const expiresAt = new Date(now.getTime() + maxAgeSeconds * 1000);
    const sessionId = randomUUID();
    const role = accountType === 'business' ? 'provider' : 'public';
    await database.authSession.create({ data: { id: sessionId, accountId: account.id, role, expiresAt } });
    const token = await signSessionToken({ subjectId: account.id, sessionId, role, expiresAt: expiresAt.getTime() }, authSecret());
    const response = authJson({ user: { id: account.id, fullName: account.fullName, email: account.email, phoneE164: account.phoneE164, role } });
    response.headers.append('set-cookie', serializeSessionCookie(token, { secure: process.env.NODE_ENV === 'production', maxAgeSeconds }));
    return response;
  } catch (error) {
    if (error instanceof Error && error.message === 'AUTH_DATABASE_UNCONFIGURED') {
      return authJson({ error: 'Account database is not configured yet.', code: 'AUTH_DATABASE_UNCONFIGURED' }, 503);
    }
    if (error instanceof Error && error.message === 'AUTH_UNCONFIGURED') {
      return authJson({ error: 'Account signing is not configured yet.', code: 'AUTH_SECRET_UNCONFIGURED' }, 503);
    }
    return authJson({ error: 'Sign-in is temporarily unavailable. Please try again.' }, 500);
  }
}
