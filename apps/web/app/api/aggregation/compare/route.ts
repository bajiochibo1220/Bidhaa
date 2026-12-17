import { buildSideBySideComparison } from '../../../../../../packages/shared-kernel/src/comparison/index.ts';
import {
  createDirectoryCatalog,
  DirectoryCatalogUnavailableError,
  type DirectoryCatalog,
} from '../_repository.ts';
import type { DirectoryEntity } from '../../../../../../packages/shared-kernel/src/aggregation/index.ts';

function hasIds(value: unknown): value is { ids: unknown } {
  return typeof value === 'object' && value !== null && 'ids' in value;
}

function isEntityIdList(value: unknown): value is string[] {
  return Array.isArray(value) &&
    value.length >= 2 &&
    value.length <= 4 &&
    value.every((id: unknown) => typeof id === 'string' && id.trim().length > 0) &&
    new Set(value).size === value.length;
}

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (!hasIds(body) || !isEntityIdList(body.ids)) {
    return Response.json({ error: 'Comparison requires 2-4 distinct, non-empty entity ids', code: 'VALIDATION' }, { status: 400 });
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
  let entities: readonly DirectoryEntity[];
  try {
    entities = await catalog.compare(body.ids);
  } catch (error) {
    if (error instanceof TypeError) {
      return Response.json({ error: 'One or more directory entities were not found', code: 'NOT_FOUND' }, { status: 404 });
    }
    throw error;
  }
  const rows = entities.map((entity) => ({
    entityId: entity.id,
    attributes: [
      { name: 'Name', value: entity.name },
      { name: 'Category', value: entity.category },
      { name: 'Location', value: entity.location },
      { name: 'Rating', value: entity.rating },
      { name: 'Price', value: entity.price ?? null },
      { name: 'Specialties', value: entity.specialties },
      { name: 'Availability', value: entity.availability },
      { name: 'Verification', value: entity.verification },
      ...Object.entries(entity.attributes ?? {}).map(([name, value]) => ({
        name: name
          .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
          .replace(/[_-]+/g, ' ')
          .replace(/^\w/, (first) => first.toUpperCase()),
        value,
      })),
    ],
  }));
  const firstEntity = entities.at(0);
  if (!firstEntity) throw new Error('Directory catalog returned an empty comparison');
  const event = 'aggregation.compared';
  await catalog.recordEvent({ event, category: firstEntity.category, resultCount: entities.length, comparisonCount: entities.length });
  return Response.json({
    comparison: buildSideBySideComparison(rows),
    entityIds: entities.map((entity) => entity.id),
    entityNames: entities.map((entity) => entity.name),
    event,
    eventRecorded: catalog.dataSource === 'database',
    dataSource: catalog.dataSource,
    complete: catalog.complete,
  });
}
