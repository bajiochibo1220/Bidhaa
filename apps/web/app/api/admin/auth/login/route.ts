import { randomUUID } from 'node:crypto';
import { decryptTotpSecret, serializeSessionCookie, signSessionToken, verifyPassword, verifyTotpCode } from '@bidhaalink/security';
import { AUTH_SESSION_HOURS, authDatabase, authJson, authSecret, consumeAuthAttempt, normalizeEmail } from '../../../auth/_runtime';

export async function POST(request: Request): Promise<Response> {
  try {
    const body: unknown = await request.json();
    if (typeof body !== 'object' || body === null) return authJson({ error: 'Enter your admin sign-in details and authenticator code.' }, 400);
    const data = body as Record<string, unknown>;
    const email = normalizeEmail(data.email);
    const password = typeof data.password === 'string' ? data.password : '';
    const code = typeof data.code === 'string' ? data.code : '';
    const limited = await consumeAuthAttempt(request, `admin:${email ?? 'invalid'}`);
    if (!limited.allowed) return authJson({ error: 'Too many attempts. Please try again later.' }, 429, { 'retry-after': String(limited.retryAfterSeconds) });
    const account = email ? await authDatabase().platformAccount.findUnique({ where: { email }, include: { passwordCredential: true } }) : null;
    if (!account || account.status !== 'active' || !account.roles.includes('admin') || !account.passwordCredential || !account.totpSecretEnc) return authJson({ error: 'Those admin sign-in details could not be verified.' }, 401);
    const passwordValid = await verifyPassword(password, account.passwordCredential.passwordHash);
    let codeValid = false;
    try { codeValid = verifyTotpCode(decryptTotpSecret(account.totpSecretEnc, authSecret()), code); } catch { codeValid = false; }
    if (!passwordValid || !codeValid) return authJson({ error: 'Those admin sign-in details could not be verified.' }, 401);
    const now = new Date();
    const expiresAt = new Date(now.getTime() + AUTH_SESSION_HOURS * 60 * 60_000);
    const sessionId = randomUUID();
    await authDatabase().authSession.create({ data: { id: sessionId, accountId: account.id, role: 'admin', expiresAt } });
    const token = await signSessionToken({ subjectId: account.id, sessionId, role: 'admin', expiresAt: expiresAt.getTime() }, authSecret());
    const response = authJson({ user: { id: account.id, fullName: account.fullName, role: 'admin' } });
    response.headers.append('set-cookie', serializeSessionCookie(token, { secure: process.env.NODE_ENV === 'production', maxAgeSeconds: AUTH_SESSION_HOURS * 3600 }));
    return response;
  } catch (error) {
    const unavailable = error instanceof Error && error.message.includes('UNCONFIGURED');
    return authJson({ error: unavailable ? 'Admin sign-in is not configured yet.' : 'Admin sign-in is temporarily unavailable.' }, unavailable ? 503 : 500);
  }
}
