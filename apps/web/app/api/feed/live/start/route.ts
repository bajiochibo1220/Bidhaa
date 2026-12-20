import { resolveFeedActor } from '../../_auth';

export async function POST(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  return Response.json({ error: 'RTMP/HLS live streaming provider is not configured', code: 'LIVE_UNCONFIGURED', event: 'feed.live.blocked' }, { status: 503 });
}
