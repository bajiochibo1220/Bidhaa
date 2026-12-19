import { clearSessionCookie, readSessionCookie, verifySessionToken } from '@bidhaalink/security';
import { authDatabase, authJson, authSecret } from '../_runtime';

export async function POST(request: Request): Promise<Response> {
  const secure = process.env.NODE_ENV === 'production';
  try {
    const token = readSessionCookie(request);
    const claims = token ? await verifySessionToken(token, authSecret()) : null;
    if (claims) await authDatabase().authSession.updateMany({ where: { id: claims.sessionId, accountId: claims.subjectId, revokedAt: null }, data: { revokedAt: new Date() } });
  } catch {
    // Clearing the browser token is still safe if the database is unavailable.
  }
  const response = authJson({ ok: true });
  response.headers.append('set-cookie', clearSessionCookie(secure));
  return response;
}
