import { createDatabaseClient } from '@bidhaalink/database';
import {
  normalizeComposerPublishState,
  validateUserPostDraft,
} from '../../../../../../domains/social-platform/src/feed/index.ts';

function authenticate(request: Request): { userId: string; role: string } | null {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  const role = request.headers.get('x-bidhaalink-role')?.trim();
  if (!userId || !['public', 'admin', 'provider'].includes(role ?? '')) return null;
  return { userId, role: role! };
}

export async function POST(request: Request): Promise<Response> {
  const actor = authenticate(request);
  if (!actor) return Response.json({ error: 'Trusted author authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  if (!process.env.DATABASE_URL) return Response.json({ error: 'DATABASE_URL is required', code: 'FEED_DATABASE_UNCONFIGURED' }, { status: 503 });

  let body: { body?: unknown; category?: unknown; format?: unknown; title?: unknown; privacy?: unknown; publish?: unknown; publishAt?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 });
  }

  if (typeof body.body !== 'string' || typeof body.category !== 'string') {
    return Response.json({ error: 'Post body and category are required', code: 'VALIDATION' }, { status: 400 });
  }
  const format = typeof body.format === 'string' ? body.format : 'text';
  const privacy = typeof body.privacy === 'string' ? body.privacy : 'public';
  const publish = typeof body.publish === 'string' ? body.publish : 'publish';
  try {
    validateUserPostDraft({ body: body.body, category: body.category, privacy, format });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : 'Invalid post', code: 'VALIDATION' }, { status: 400 });
  }

  let status: 'draft' | 'published';
  try {
    status = normalizeComposerPublishState(publish);
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : 'Invalid publish state', code: 'VALIDATION' }, { status: 400 });
  }

  if (publish === 'schedule' && typeof body.publishAt !== 'string') {
    return Response.json({ error: 'Scheduled posts require publishAt', code: 'VALIDATION' }, { status: 400 });
  }

  try {
    const database = createDatabaseClient();
    const post = await database.post.create({
      data: {
        id: crypto.randomUUID(),
        authorId: actor.role === 'provider' ? null : actor.userId,
        authorBusinessId: actor.role === 'provider' ? actor.userId : null,
        authorType: actor.role === 'provider' ? 'business' : 'user',
        category: body.category,
        contentType: format,
        ...(typeof body.title === 'string' ? { title: body.title } : {}),
        body: body.body,
        privacy,
        status,
        ...(publish === 'schedule' && typeof body.publishAt === 'string'
          ? { publishAt: new Date(body.publishAt) }
          : {}),
      },
    });
    return Response.json(
      { post, event: status === 'draft' ? 'feed.post.drafted' : 'feed.post.created' },
      { status: 201 },
    );
  } catch (error) {
    return Response.json({ error: 'Post could not be created', code: 'FEED_UNAVAILABLE', detail: error instanceof Error ? error.message : undefined }, { status: 500 });
  }
}
