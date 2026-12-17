import { parseDirectoryAggregationIntent } from '../../../../../packages/shared-kernel/src/aggregation/index.ts';
import { SharedSearchStore } from '../../../../../packages/shared-kernel/src/search/index.ts';
import { createDirectoryCatalog, DirectoryCatalogUnavailableError, type DirectoryCatalog } from '../aggregation/_repository.ts';

export async function GET(request: Request): Promise<Response> {
  const query = new URL(request.url).searchParams.get('q')?.trim() ?? '';
  if (!query || query.length > 500) {
    return Response.json({ error: 'Search query must contain 1-500 characters', code: 'VALIDATION' }, { status: 400 });
  }
  const intent = parseDirectoryAggregationIntent(query);
  if (!intent) return Response.json({ aggregation: false, results: [] });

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
