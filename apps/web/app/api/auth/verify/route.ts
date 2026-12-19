import { randomUUID } from 'node:crypto';
import { serializeSessionCookie, signSessionToken } from '@bidhaalink/security';
import {
  AUTH_SESSION_HOURS, authDatabase, authJson, authSecret, isVerificationCodeValid,
} from '../_runtime';

export async function POST(request: Request): Promise<Response> {
  try {
    const body: unknown = await request.json();
    if (typeof body !== 'object' || body === null) return authJson({ error: 'Enter the verification code we sent you.' }, 400);
    const { challengeId, code } = body as Record<string, unknown>;
    if (typeof challengeId !== 'string' || typeof code !== 'string' || !/^\d{6}$/u.test(code)) return authJson({ error: 'Enter the six-digit verification code.' }, 400);
    const database = authDatabase();
    const challenge = await database.accountVerificationChallenge.findUnique({ where: { id: challengeId } });
    if (!challenge || challenge.purpose !== 'signup' || challenge.consumedAt || challenge.expiresAt <= new Date() || challenge.attempts >= 5) return authJson({ error: 'This code has expired. Request a new one.' }, 400);
    if (!isVerificationCodeValid(challenge.id, code, challenge.codeHash)) {
      await database.accountVerificationChallenge.updateMany({ where: { id: challenge.id, consumedAt: null, attempts: { lt: 5 } }, data: { attempts: { increment: 1 } } });
      return authJson({ error: 'That code is not correct. Check it and try again.' }, 400);
    }
    const now = new Date();
    const expiresAt = new Date(now.getTime() + AUTH_SESSION_HOURS * 60 * 60_000);
    const sessionId = randomUUID();
    const account = await database.$transaction(async (transaction) => {
      const consumed = await transaction.accountVerificationChallenge.updateMany({ where: { id: challenge.id, purpose: 'signup', consumedAt: null, expiresAt: { gt: now }, attempts: { lt: 5 } }, data: { consumedAt: now } });
      if (consumed.count !== 1) return null;
      const verified = await transaction.platformAccount.update({
        where: { id: challenge.accountId },
        data: { status: 'active', ...(challenge.channel === 'email' ? { emailVerifiedAt: now } : { phoneVerifiedAt: now }) },
        select: { id: true, fullName: true, email: true, phoneE164: true },
      });
      await transaction.authSession.create({ data: { id: sessionId, accountId: verified.id, role: 'public', expiresAt } });
      return verified;
    });
    if (!account) return authJson({ error: 'This code has already been used. Request a new one.' }, 400);
    const token = await signSessionToken({ subjectId: account.id, sessionId, role: 'public', expiresAt: expiresAt.getTime() }, authSecret());
    const response = authJson({ user: account });
    response.headers.append('set-cookie', serializeSessionCookie(token, { secure: process.env.NODE_ENV === 'production', maxAgeSeconds: AUTH_SESSION_HOURS * 3600 }));
    return response;
  } catch (error) {
    const unavailable = error instanceof Error && error.message.includes('UNCONFIGURED');
    return authJson({ error: unavailable ? 'Account services are not configured yet.' : 'We could not verify your account. Please try again.' }, unavailable ? 503 : 500);
  }
}
