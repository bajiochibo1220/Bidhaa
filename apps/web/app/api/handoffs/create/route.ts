import { authenticateHandoff, handoffJson, handoffStore } from '../_runtime';

export async function POST(request: Request): Promise<Response> {
  const user = authenticateHandoff(request);
  if (!user) return handoffJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  if (user.role !== 'admin' && user.role !== 'provider') return handoffJson({ error: 'Institution admin role is required', code: 'FORBIDDEN' }, 403);
  let body: { institutionId?: unknown; businessId?: unknown; title?: unknown; description?: unknown; icon?: unknown; url?: unknown; category?: unknown; disclaimerRequired?: unknown; openedInNewTab?: unknown; active?: unknown; order?: unknown };
  try {
    body = await request.json();
  } catch {
    return handoffJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  if (typeof body.institutionId !== 'string' || typeof body.title !== 'string' || typeof body.description !== 'string' || typeof body.icon !== 'string' || typeof body.url !== 'string' || typeof body.category !== 'string') {
    return handoffJson({ error: 'Institution handoff fields are required', code: 'VALIDATION' }, 400);
  }
  if (typeof body.disclaimerRequired !== 'boolean' || typeof body.openedInNewTab !== 'boolean' || typeof body.active !== 'boolean' || typeof body.order !== 'number' || !Number.isSafeInteger(body.order) || body.order < 0) {
    return handoffJson({ error: 'Handoff configuration fields are invalid', code: 'VALIDATION' }, 400);
  }
  try {
    const handoff = handoffStore.registerLink({
      institutionId: body.institutionId,
      ...(typeof body.businessId === 'string' ? { businessId: body.businessId } : {}),
      title: body.title,
      description: body.description,
      icon: body.icon,
      url: body.url,
      category: body.category,
      disclaimerRequired: body.disclaimerRequired,
      openedInNewTab: body.openedInNewTab,
      active: body.active,
      order: body.order,
      createdAt: new Date().toISOString(),
    });
    return handoffJson({ handoff }, 201);
  } catch (error) {
    return handoffJson({ error: error instanceof Error ? error.message : 'Handoff configuration failed', code: 'VALIDATION' }, 400);
  }
}
