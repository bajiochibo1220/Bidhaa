export async function POST(request: Request): Promise<Response> {
  if (!request.headers.get('x-bidhaalink-user-id')) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  return Response.json({ error: 'RTMP/HLS live streaming provider is not configured', code: 'LIVE_UNCONFIGURED', event: 'feed.live.blocked' }, { status: 503 });
}
