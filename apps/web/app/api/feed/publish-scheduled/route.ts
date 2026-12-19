import { timingSafeEqual } from 'node:crypto';
import { createDatabaseClient } from '@bidhaalink/database';

function authorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  const token = request.headers.get('authorization')?.replace(/^Bearer\s+/iu, '') ?? '';
  if (!secret || token.length !== secret.length) return false;
  return timingSafeEqual(Buffer.from(token), Buffer.from(secret));
}

export async function GET(request: Request): Promise<Response> {
  if (!process.env.CRON_SECRET) return Response.json({ error: 'Scheduled publishing is not configured.' }, { status: 503 });
  if (!authorized(request)) return Response.json({ error: 'Scheduled publishing requires trusted job authorization.' }, { status: 401 });
  try {
    const result = await createDatabaseClient().socialFeedPost.updateMany({
      where: { status: 'scheduled', scheduledAt: { lte: new Date() } },
      data: { status: 'published', scheduledAt: null },
    });
    return Response.json({ published: result.count });
  } catch {
    return Response.json({ error: 'Scheduled posts could not be published.' }, { status: 503 });
  }
}
