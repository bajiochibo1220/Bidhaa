import { validatePassword, hashPassword } from '@bidhaalink/security';
import { authDatabase, authJson, consumeAuthAttempt, isVerificationCodeValid, normalizeEmail, normalizeKenyanPhone } from '../_runtime';

export async function POST(request: Request): Promise<Response> {
  try {
    const body: unknown = await request.json();
    if (typeof body !== 'object' || body === null) return authJson({ error: 'Enter the reset code and your new password.' }, 400);
    const data = body as Record<string, unknown>;
    const identifier = typeof data.identifier === 'string' ? data.identifier : '';
    const code = typeof data.code === 'string' ? data.code : '';
    const password = typeof data.password === 'string' ? data.password : '';
    const validation = validatePassword(password);
    if (!identifier || !/^\d{6}$/u.test(code) || validation) return authJson({ error: validation ?? 'Enter the phone or email and six-digit reset code.' }, 400);
    const phone = normalizeKenyanPhone(identifier);
    const email = normalizeEmail(identifier);
    if (!phone && !email) return authJson({ error: 'That code could not be verified. Request a new one.' }, 400);
    const limited = await consumeAuthAttempt(request, `reset-code:${identifier}`);
    if (!limited.allowed) return authJson({ error: 'Too many attempts. Request a new reset code later.' }, 429, { 'retry-after': String(limited.retryAfterSeconds) });
    const database = authDatabase();
    const account = await database.platformAccount.findFirst({ where: { ...(phone ? { phoneE164: phone } : { email: email! }) }, select: { id: true } });
    const challenge = account ? await database.accountVerificationChallenge.findFirst({ where: { accountId: account.id, purpose: 'password_reset', consumedAt: null }, orderBy: { createdAt: 'desc' } }) : null;
    if (!challenge || challenge.purpose !== 'password_reset' || challenge.consumedAt || challenge.expiresAt <= new Date() || challenge.attempts >= 5) return authJson({ error: 'This code has expired. Request a new one.' }, 400);
    if (!isVerificationCodeValid(challenge.id, code, challenge.codeHash)) {
      await database.accountVerificationChallenge.updateMany({ where: { id: challenge.id, attempts: { lt: 5 }, consumedAt: null }, data: { attempts: { increment: 1 } } });
      return authJson({ error: 'That code is not correct. Check it and try again.' }, 400);
    }
    const passwordHash = await hashPassword(password);
    const changed = await database.$transaction(async (transaction) => {
      const consumed = await transaction.accountVerificationChallenge.updateMany({ where: { id: challenge.id, purpose: 'password_reset', consumedAt: null, expiresAt: { gt: new Date() }, attempts: { lt: 5 } }, data: { consumedAt: new Date() } });
      if (consumed.count !== 1) return false;
      await transaction.platformPassword.update({ where: { accountId: challenge.accountId }, data: { passwordHash, changedAt: new Date() } });
      await transaction.authSession.updateMany({ where: { accountId: challenge.accountId, revokedAt: null }, data: { revokedAt: new Date() } });
      return true;
    });
    return changed ? authJson({ message: 'Your password has been updated. You can now sign in.' }) : authJson({ error: 'This code has already been used. Request a new one.' }, 400);
  } catch {
    return authJson({ error: 'Password reset is temporarily unavailable.' }, 503);
  }
}
