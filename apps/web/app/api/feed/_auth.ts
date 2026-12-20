import { readSessionCookie, verifySessionToken } from '@bidhaalink/security';
import { authDatabase, authSecret } from '../auth/_runtime';

export type FeedActor = {
  readonly userId: string;
  readonly role: 'public' | 'provider' | 'admin';
};

export async function resolveFeedActor(request: Request): Promise<FeedActor | null> {
  try {
    const token = readSessionCookie(request);
    if (!token) return null;
    const claims = await verifySessionToken(token, authSecret());
    if (!claims || (claims.role !== 'public' && claims.role !== 'provider' && claims.role !== 'admin')) return null;
    const session = await authDatabase().authSession.findFirst({
      where: {
        id: claims.sessionId,
        accountId: claims.subjectId,
        role: claims.role,
        revokedAt: null,
        expiresAt: { gt: new Date() },
        account: { status: 'active' },
      },
      select: { accountId: true },
    });
    if (!session) return null;
    return Object.freeze({ userId: session.accountId, role: claims.role });
  } catch {
    return null;
  }
}
