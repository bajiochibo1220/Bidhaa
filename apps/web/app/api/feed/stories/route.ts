import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../_auth';

export async function GET(): Promise<Response> {
  if (!process.env.DATABASE_URL) return Response.json({ error: 'DATABASE_URL is required', code: 'FEED_DATABASE_UNCONFIGURED' }, { status: 503 });
  try {
    const database = createDatabaseClient();
    const stories = await database.story.findMany({ where: { expiresAt: { gt: new Date() } }, orderBy: { createdAt: 'desc' }, take: 50 });
    return Response.json({ stories });
  } catch { return Response.json({ error: 'Stories could not be loaded', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}

export async function POST(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const userId = actor.userId;
  let body: { mediaUrl?: unknown; text?: unknown; duration?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (typeof body.mediaUrl !== 'string' && typeof body.text !== 'string') return Response.json({ error: 'Story media or text is required', code: 'VALIDATION' }, { status: 400 });
  try {
    const database = createDatabaseClient();
    const story = await database.story.create({
      data: {
        id: crypto.randomUUID(),
        userId,
        ...(typeof body.mediaUrl === 'string' ? { mediaUrl: body.mediaUrl } : {}),
        ...(typeof body.text === 'string' ? { text: body.text } : {}),
        duration: typeof body.duration === 'number' ? body.duration : 5,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    });
    return Response.json({ story, event: 'feed.story.created' }, { status: 201 });
  } catch { return Response.json({ error: 'Story could not be created', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}
