import { authenticate, favouritesJson, favouritesStore } from '../_runtime';

export function DELETE(request: Request, context: { params: Promise<{ id: string }> }): Response | Promise<Response> {
  const user = authenticate(request);
  if (!user) return favouritesJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  return context.params.then((params) => {
    const removed = favouritesStore.removeFavourite(user.userId, params.id);
    return removed
      ? favouritesJson({ deleted: true, favouriteId: params.id, event: 'favourites.removed' })
      : favouritesJson({ error: 'Favourite is missing or unauthorized', code: 'FORBIDDEN' }, 403);
  });
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const user = authenticate(request);
  if (!user) return favouritesJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  const params = await context.params;
  let body: { notes?: unknown; customLabel?: unknown; order?: unknown };
  try {
    body = await request.json();
  } catch {
    return favouritesJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  try {
    const favourite = favouritesStore.updateFavourite(user.userId, params.id, {
      ...(typeof body.notes === 'string' ? { notes: body.notes } : {}),
      ...(typeof body.customLabel === 'string' ? { customLabel: body.customLabel } : {}),
      ...(typeof body.order === 'number' ? { order: body.order } : {}),
    });
    return favouritesJson({ favourite });
  } catch (error) {
    return favouritesJson({ error: error instanceof Error ? error.message : 'Favourite update failed', code: 'FORBIDDEN' }, 403);
  }
}
