import { parseDirectoryAggregationIntent } from '../../../../../packages/shared-kernel/src/aggregation/index.ts';
import { SharedSearchStore } from '../../../../../packages/shared-kernel/src/search/index.ts';
import { createDirectoryCatalog, DirectoryCatalogUnavailableError, type DirectoryCatalog } from '../aggregation/_repository.ts';
import { createDatabaseClient } from '@bidhaalink/database';

export async function GET(request: Request): Promise<Response> {
  const query = new URL(request.url).searchParams.get('q')?.trim() ?? '';
  if (!query || query.length > 500) {
    return Response.json({ error: 'Search query must contain 1-500 characters', code: 'VALIDATION' }, { status: 400 });
  }
  const intent = new URL(request.url).searchParams.get('mode') === 'aggregation' ? parseDirectoryAggregationIntent(query) : null;
  if (!intent) {
    if (!process.env.DATABASE_URL) return Response.json({ error: 'Search is temporarily unavailable.', code: 'SEARCH_UNAVAILABLE' }, { status: 503 });
    try {
      const database = createDatabaseClient();
      const [posts, businesses, people] = await Promise.all([
        database.socialFeedPost.findMany({ where: { status: 'published', visibility: 'public', isDemo: false, OR: [{ title: { contains: query, mode: 'insensitive' } }, { body: { contains: query, mode: 'insensitive' } }, { authorName: { contains: query, mode: 'insensitive' } }] }, orderBy: { createdAt: 'desc' }, take: 10, select: { id: true, title: true, body: true, authorName: true, authorKind: true, category: true, cardType: true } }),
        database.directoryEntityRecord.findMany({ where: { isPublished: true, isDemo: false, OR: [{ name: { contains: query, mode: 'insensitive' } }, { location: { contains: query, mode: 'insensitive' } }, { region: { contains: query, mode: 'insensitive' } }, { attributes: { path: ['uniqueTag'], string_contains: query } }] }, orderBy: [{ verification: 'desc' }, { name: 'asc' }], take: 10, select: { id: true, name: true, category: true, location: true, region: true, specialties: true, verification: true, attributes: true } }),
        database.platformAccount.findMany({ where: { status: 'active', fullName: { contains: query, mode: 'insensitive' } }, orderBy: { fullName: 'asc' }, take: 10, select: { id: true, fullName: true } }),
      ]);
      return Response.json({ aggregation: false, query, tabs: ['Posts', 'Businesses', 'People'], results: {
        posts: posts.map((post) => ({ id: post.id, title: post.title ?? post.body.slice(0, 100), description: post.body, authorName: post.authorName, authorKind: post.authorKind, category: post.category, type: post.cardType, href: `/feed/${encodeURIComponent(post.id)}` })),
        businesses: businesses.map((business) => ({ id: business.id, name: business.name, category: business.category, location: business.region ? `${business.location}, ${business.region}` : business.location, specialties: business.specialties, verified: business.verification === 'verified', uniqueTag: typeof business.attributes === 'object' && business.attributes !== null && !Array.isArray(business.attributes) && typeof business.attributes.uniqueTag === 'string' ? business.attributes.uniqueTag : undefined, href: business.category === 'health' ? `/health/facility/${encodeURIComponent(business.id)}` : `/businesses/${encodeURIComponent(business.category)}/${encodeURIComponent(business.id)}` })),
        people: people.map((person) => ({ id: person.id, name: person.fullName, href: `/profile/${encodeURIComponent(person.id)}` })),
      } }, { headers: { 'cache-control': 'private, no-store' } });
    } catch { return Response.json({ error: 'Search is temporarily unavailable. Please try again.', code: 'SEARCH_UNAVAILABLE' }, { status: 503 }); }
  }

  let catalog: DirectoryCatalog;
  try {
    catalog = createDirectoryCatalog();
  } catch (error) {
    if (error instanceof DirectoryCatalogUnavailableError) {
      return Response.json({ error: error.message, code: 'DIRECTORY_UNAVAILABLE' }, { status: 503 });
    }
    throw error;
  }

  if (intent.bestOf) {
    const entities = await catalog.bestOf(
      intent.category,
      intent.filters.region,
      intent.filters.country,
      intent.limit,
    );
    const event = 'aggregation.best_of.viewed';
    await catalog.recordEvent({ event, category: intent.category, resultCount: entities.length });
    return Response.json({
      aggregation: true,
      bestOf: true,
      event,
      eventRecorded: catalog.dataSource === 'database',
      category: intent.category,
      entities: entities.map((entity) => ({
        entityId: entity.id,
        title: entity.name,
        description: entity.specialties.join(', '),
        category: entity.category,
        locationText: entity.location,
        rating: entity.rating,
      })),
      dataSource: catalog.dataSource,
      complete: catalog.complete,
    });
  }

  const entities = await catalog.search(intent.filters);
  const search = new SharedSearchStore();
  const publishedAt = new Date().toISOString();
  for (const entity of entities) {
    const searchableText = [
      entity.name,
      entity.category,
      entity.location,
      entity.country,
      entity.region,
      entity.landmark,
      ...entity.specialties,
    ].filter((value): value is string => value !== undefined).join(' ');
    search.indexEntity({
      entityId: entity.id,
      type: 'business',
      title: entity.name,
      description: entity.specialties.join(', '),
      category: entity.category,
      keywords: entity.specialties,
      location: {
        ...(entity.country ? { country: entity.country } : {}),
        ...(entity.region ? { region: entity.region } : {}),
        ...(entity.landmark ? { landmark: entity.landmark } : {}),
        ...(entity.latitude !== undefined ? { latitude: entity.latitude } : {}),
        ...(entity.longitude !== undefined ? { longitude: entity.longitude } : {}),
      },
      locationText: entity.location,
      rating: entity.rating,
      ...(entity.price !== undefined && entity.currency ? { price: { currency: entity.currency, amount: entity.price } } : {}),
      verified: entity.verification === 'verified',
      publishedAt,
      visibility: 'public',
      searchableText,
    });
  }
  const results = search.search({
    query: intent.searchQuery,
    category: intent.category,
    aggregation: true,
    ...(intent.filters.landmark ? { nearLandmark: intent.filters.landmark } : {}),
  });
  const event = 'aggregation.viewed';
  await catalog.recordEvent({ event, category: intent.category, resultCount: results.length });
  return Response.json({
    aggregation: true,
    event,
    eventRecorded: catalog.dataSource === 'database',
    category: intent.category,
    results,
    entities: results.map(({ entity }) => entity),
    dataSource: catalog.dataSource,
    complete: catalog.complete,
  });
}
