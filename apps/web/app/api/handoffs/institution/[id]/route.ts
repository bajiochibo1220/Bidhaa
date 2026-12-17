import { authenticateHandoff, handoffJson, handoffStore } from '../../_runtime';

export async function GET(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const user = authenticateHandoff(request);
  if (!user) return handoffJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  const { id } = await context.params;
  return handoffJson({ institutionId: id, handoffs: handoffStore.listLinks(id) });
}
