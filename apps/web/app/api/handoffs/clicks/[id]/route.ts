import { authenticateHandoff, handoffJson, handoffStore } from '../../_runtime';

export async function GET(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const user = authenticateHandoff(request);
  if (!user) return handoffJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  if (user.role !== 'admin' && user.role !== 'provider') return handoffJson({ error: 'Institution admin role is required', code: 'FORBIDDEN' }, 403);
  const { id } = await context.params;
  const clicks = handoffStore.listClicksForHandoff(id);
  return handoffJson({ handoffId: id, clicks, totalClicks: clicks.length });
}
