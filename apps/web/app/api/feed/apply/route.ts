export async function POST(request: Request): Promise<Response> {
  if (!request.headers.get('x-bidhaalink-user-id')) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  return Response.json({ error: 'Application workflow and document adapter are not configured', code: 'APPLICATION_UNCONFIGURED', event: 'feed.application.blocked' }, { status: 503 });
}
