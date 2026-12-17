import { createDirectoryCatalog, DirectoryCatalogUnavailableError, type DirectoryCatalog } from '../../_repository.ts';

export async function GET(request: Request, context: { params: Promise<{ category: string }> }): Promise<Response> {
  const { category } = await context.params;
  const params = new URL(request.url).searchParams;
  const region = params.get('region') ?? undefined;
  const country = params.get('country') ?? undefined;
  const rawLimit = params.get('limit');
  const limit = rawLimit === null ? 10 : Number(rawLimit);
  if (
    !category.trim() ||
    (region !== undefined && region.length > 128) ||
    (country !== undefined && country.length > 128) ||
    !Number.isSafeInteger(limit) ||
    limit < 1 ||
    limit > 50
  ) {
    return Response.json({ error: 'Invalid best-of query', code: 'VALIDATION' }, { status: 400 });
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
  const entities = await catalog.bestOf(category, region, country, limit);
  const event = 'aggregation.best_of.viewed';
  await catalog.recordEvent({ event, category, resultCount: entities.length });
  return Response.json({
    category,
    entities,
    event,
    eventRecorded: catalog.dataSource === 'database',
    dataSource: catalog.dataSource,
    complete: catalog.complete,
  });
}
