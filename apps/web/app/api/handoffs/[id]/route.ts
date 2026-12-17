import { authenticateHandoff, handoffJson, handoffStore } from '../_runtime';

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const user = authenticateHandoff(request);
  if (!user) return handoffJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  if (user.role !== 'admin' && user.role !== 'provider') return handoffJson({ error: 'Institution admin role is required', code: 'FORBIDDEN' }, 403);
  const { id } = await context.params;
  let body: { title?: unknown; description?: unknown; icon?: unknown; url?: unknown; category?: unknown; disclaimerRequired?: unknown; openedInNewTab?: unknown; active?: unknown; order?: unknown };
  try {
    body = await request.json();
  } catch {
    return handoffJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  try {
    const handoff = handoffStore.updateLink(id, {
      ...(typeof body.title === 'string' ? { title: body.title } : {}),
      ...(typeof body.description === 'string' ? { description: body.description } : {}),
      ...(typeof body.icon === 'string' ? { icon: body.icon } : {}),
      ...(typeof body.url === 'string' ? { url: body.url } : {}),
      ...(typeof body.category === 'string' ? { category: body.category } : {}),
      ...(typeof body.disclaimerRequired === 'boolean' ? { disclaimerRequired: body.disclaimerRequired } : {}),
      ...(typeof body.openedInNewTab === 'boolean' ? { openedInNewTab: body.openedInNewTab } : {}),
      ...(typeof body.active === 'boolean' ? { active: body.active } : {}),
      ...(typeof body.order === 'number' ? { order: body.order } : {}),
    });
    return handoffJson({ handoff, event: 'handoff.created' });
  } catch (error) {
    return handoffJson({ error: error instanceof Error ? error.message : 'Handoff update failed', code: 'VALIDATION' }, 400);
  }
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const user = authenticateHandoff(request);
  if (!user) return handoffJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  if (user.role !== 'admin' && user.role !== 'provider') return handoffJson({ error: 'Institution admin role is required', code: 'FORBIDDEN' }, 403);
  const { id } = await context.params;
  return handoffStore.deleteLink(id)
    ? handoffJson({ deleted: true, handoffId: id })
    : handoffJson({ error: 'Handoff is missing', code: 'NOT_FOUND' }, 404);
}
