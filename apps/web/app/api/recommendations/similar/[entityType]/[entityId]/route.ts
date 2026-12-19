import { createDatabaseClient } from '@bidhaalink/database';

export async function GET(_request: Request, context: { params: Promise<{ entityType: string; entityId: string }> }): Promise<Response> {
  const { entityType, entityId } = await context.params;
  if (!['post', 'product'].includes(entityType) || !entityId.trim()) return Response.json({ error: 'A valid post or product is required.' }, { status: 400 });
  if (!process.env.DATABASE_URL) return Response.json({ error: 'Similar products are unavailable.' }, { status: 503 });
  try {
    const database = createDatabaseClient();
    const source = await database.socialFeedPost.findFirst({ where: { id: entityId, status: 'published', visibility: 'public', isDemo: false }, select: { id: true, category: true, cardType: true } });
    if (!source || (entityType === 'product' && source.cardType !== 'product')) return Response.json({ error: 'This public post was not found.' }, { status: 404 });
    const posts = await database.socialFeedPost.findMany({
      where: { id: { not: source.id }, category: source.category, cardType: 'product', status: 'published', visibility: 'public', isDemo: false },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }], take: 10,
      select: { id: true, authorId: true, businessId: true, authorName: true, authorKind: true, authorVerified: true, cardType: true, format: true, category: true, title: true, body: true, mediaUrl: true, mediaUrls: true, mediaAlt: true, price: true, currency: true, createdAt: true },
    });
    return Response.json({ entityType, entityId, recommendations: posts.map((post) => ({ ...post, price: post.price === null ? undefined : Number(post.price) })) }, { headers: { 'cache-control': 'public, max-age=30, stale-while-revalidate=60' } });
  } catch { return Response.json({ error: 'Similar products could not be loaded.' }, { status: 503 }); }
}
