import { readSessionCookie, verifySessionToken } from '@bidhaalink/security';
import { authDatabase, authSecret } from '../auth/_runtime';

export async function resolveAdminActor(request: Request): Promise<{ readonly userId: string } | null> {
  try {
    const token = readSessionCookie(request);
    if (!token) return null;
    const claims = await verifySessionToken(token, authSecret());
    if (!claims || claims.role !== 'admin') return null;
    const session = await authDatabase().authSession.findFirst({
      where: {
        id: claims.sessionId,
        accountId: claims.subjectId,
        role: 'admin',
        revokedAt: null,
        expiresAt: { gt: new Date() },
        account: { status: 'active', roles: { has: 'admin' } },
      },
      select: { accountId: true },
    });
    return session ? Object.freeze({ userId: session.accountId }) : null;
  } catch {
    return null;
  }
}
