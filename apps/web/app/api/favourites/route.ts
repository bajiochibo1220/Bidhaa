import { authenticate, favouritesJson, favouritesStore } from './_runtime';

export function GET(request: Request): Response {
  const user = authenticate(request);
  if (!user) return favouritesJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  const url = new URL(request.url);
  const favourites = favouritesStore.listFavourites(user.userId, {
    ...(url.searchParams.get('query') ? { query: url.searchParams.get('query')! } : {}),
    ...(url.searchParams.get('category') ? { category: url.searchParams.get('category')! } : {}),
    ...(url.searchParams.get('entityType') ? { entityType: url.searchParams.get('entityType')! } : {}),
  });
  return favouritesJson({ favourites });
}

export async function POST(request: Request): Promise<Response> {
  const user = authenticate(request);
  if (!user) return favouritesJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  let body: { entityType?: unknown; entityId?: unknown; category?: unknown; customLabel?: unknown; notes?: unknown; favouriteId?: unknown };
  try {
    body = await request.json();
  } catch {
    return favouritesJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  if (typeof body.entityType !== 'string' || typeof body.entityId !== 'string' || typeof body.category !== 'string') {
    return favouritesJson({ error: 'entityType, entityId and category are required', code: 'VALIDATION' }, 400);
  }
  try {
    const favourite = favouritesStore.addFavourite(user.userId, body.entityType, body.entityId, {
      ...(typeof body.favouriteId === 'string' ? { favouriteId: body.favouriteId } : {}),
      category: body.category,
      ...(typeof body.customLabel === 'string' ? { customLabel: body.customLabel } : {}),
      ...(typeof body.notes === 'string' ? { notes: body.notes } : {}),
    });
    return favouritesJson({ favourite, event: 'favourites.added' }, 201);
  } catch (error) {
    return favouritesJson({ error: error instanceof Error ? error.message : 'Favourite could not be added', code: 'VALIDATION' }, 400);
  }
}
