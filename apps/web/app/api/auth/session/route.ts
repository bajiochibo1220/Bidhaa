import { readSessionCookie, verifySessionToken } from '@bidhaalink/security';
import { authDatabase, authJson, authSecret } from '../_runtime';

export async function GET(request: Request): Promise<Response> {
  try {
    const token = readSessionCookie(request);
    const claims = token ? await verifySessionToken(token, authSecret()) : null;
    if (!claims) return authJson({ user: null }, 200, { 'cache-control': 'no-store' });
    const session = await authDatabase().authSession.findFirst({
      where: { id: claims.sessionId, accountId: claims.subjectId, role: claims.role, revokedAt: null, expiresAt: { gt: new Date() }, account: { status: 'active' } },
      select: { account: { select: { id: true, fullName: true, username: true, avatarUrl: true, email: true, phoneE164: true } }, role: true },
    });
    return authJson({ user: session ? { ...session.account, role: session.role } : null }, 200, { 'cache-control': 'no-store' });
  } catch (error) {
    const unavailable = error instanceof Error && error.message.includes('UNCONFIGURED');
    return authJson({ error: unavailable ? 'Account services are not configured yet.' : 'Session could not be checked.' }, unavailable ? 503 : 500, { 'cache-control': 'no-store' });
  }
}
