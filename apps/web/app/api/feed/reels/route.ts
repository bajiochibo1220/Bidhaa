import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../_auth';
export async function GET(): Promise<Response> {
  try {
    const database = createDatabaseClient();
    return Response.json({ reels: await database.reel.findMany({ orderBy: { createdAt: 'desc' }, take: 50 }) });
  } catch { return Response.json({ error: 'Reels could not be loaded', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}
export async function POST(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const userId = actor.userId;
  let body: { videoUrl?: unknown; caption?: unknown; duration?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (typeof body.videoUrl !== 'string' || typeof body.caption !== 'string' || typeof body.duration !== 'number' || body.duration > 60) {
    return Response.json({ error: 'A reel requires videoUrl, caption and a duration up to 60 seconds', code: 'VALIDATION' }, { status: 400 });
  }
  try {
    const database = createDatabaseClient();
    const reel = await database.reel.create({ data: { id: crypto.randomUUID(), userId, videoUrl: body.videoUrl, caption: body.caption, duration: body.duration } });
    return Response.json({ reel, event: 'feed.reel.created' }, { status: 201 });
  } catch { return Response.json({ error: 'Reel could not be created', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}
