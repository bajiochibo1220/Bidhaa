import { authenticate, favouritesJson, favouritesStore } from '../../_runtime';

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const user = authenticate(request);
  if (!user) return favouritesJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  const params = await context.params;
  let body: { folderId?: unknown };
  try {
    body = await request.json();
  } catch {
    return favouritesJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  if (typeof body.folderId !== 'string') return favouritesJson({ error: 'folderId is required', code: 'VALIDATION' }, 400);
  try {
    const favourite = favouritesStore.addToFolder(user.userId, params.id, body.folderId);
    return favouritesJson({ favourite });
  } catch (error) {
    return favouritesJson({ error: error instanceof Error ? error.message : 'Favourite folder assignment failed', code: 'FORBIDDEN' }, 403);
  }
}
