import { createDatabaseClient } from '@bidhaalink/database';

export async function GET(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  if (!process.env.DATABASE_URL) {
    return Response.json(
      { error: 'DATABASE_URL is required', code: 'FEED_DATABASE_UNCONFIGURED' },
      { status: 503 },
    );
  }

  const { id } = await context.params;
  if (!id.trim()) {
    return Response.json({ error: 'Post id is required', code: 'VALIDATION' }, { status: 400 });
  }

  try {
    const database = createDatabaseClient();
    const record = await database.socialFeedPost.findFirst({
      where: { id, status: 'published', visibility: 'public' },
    });
    if (!record) {
      return Response.json(
        { error: 'This post is unavailable or no longer public', code: 'NOT_FOUND' },
        { status: 404 },
      );
    }
    return Response.json({
      post: {
        id: record.id,
        authorId: record.authorId,
        authorName: record.authorName,
        authorVerified: record.authorVerified,
        cardType: record.cardType,
        format: record.format,
        category: record.category,
        ...(record.title ? { title: record.title } : {}),
        body: record.body,
        ...(record.mediaUrl ? { mediaUrl: record.mediaUrl } : {}),
        ...(record.mediaAlt ? { mediaAlt: record.mediaAlt } : {}),
        ...(record.locationLabel ? { locationLabel: record.locationLabel } : {}),
        ...(record.landmark ? { landmark: record.landmark } : {}),
      },
    });
  } catch (error) {
    return Response.json(
      { error: 'Unable to load the public post', code: 'FEED_UNAVAILABLE', detail: error instanceof Error ? error.message : undefined },
      { status: 500 },
    );
  }
}
