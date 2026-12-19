import { NextResponse, type NextRequest } from 'next/server';
import { readSessionCookie, verifySessionToken } from '@bidhaalink/security';
import { createDatabaseClient } from '@bidhaalink/database';

type AuthDatabase = ReturnType<typeof createDatabaseClient>;
type AuthDatabaseGlobal = typeof globalThis & { bidhaalinkProxyDatabase?: AuthDatabase };
const runtime = globalThis as AuthDatabaseGlobal;

function getAuthDatabase(): AuthDatabase | null {
  if (!process.env.DATABASE_URL) return null;
  runtime.bidhaalinkProxyDatabase ??= createDatabaseClient();
  return runtime.bidhaalinkProxyDatabase;
}

export async function proxy(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith('/api/')) return NextResponse.next();

  const headers = new Headers(request.headers);
  headers.delete('x-bidhaalink-user-id');
  headers.delete('x-bidhaalink-role');

  const secret = process.env.AUTH_SECRET;
  const token = readSessionCookie(request);
  if (secret && token) {
    const session = await verifySessionToken(token, secret);
    if (session) {
      let activeSession: { id: string } | null = null;
      try {
        const database = getAuthDatabase();
        activeSession = database ? await database.authSession.findFirst({
          where: { id: session.sessionId, accountId: session.subjectId, role: session.role, revokedAt: null, expiresAt: { gt: new Date() }, account: { status: 'active' } },
          select: { id: true },
        }) : null;
      } catch { activeSession = null; }
      if (activeSession) {
        headers.set('x-bidhaalink-user-id', session.subjectId);
        headers.set('x-bidhaalink-role', session.role);
      }
    }
  }

  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ['/api/:path*'],
};
