import { authenticateHandoff, handoffJson, handoffStore } from '../../_runtime';

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const user = authenticateHandoff(request);
  if (!user) return handoffJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  const { id } = await context.params;
  let body: { institutionId?: unknown; title?: unknown; sourcePage?: unknown; consentCaptured?: unknown };
  try {
    body = await request.json();
  } catch {
    return handoffJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  if (typeof body.institutionId !== 'string' || typeof body.title !== 'string') return handoffJson({ error: 'institutionId and title are required', code: 'VALIDATION' }, 400);
  try {
    const click = handoffStore.recordClick({
      clickId: crypto.randomUUID(),
      handoffId: id,
      userId: user.userId,
      institutionId: body.institutionId,
      title: body.title,
      consentCaptured: body.consentCaptured === true,
      ...(typeof body.sourcePage === 'string' ? { sourcePage: body.sourcePage } : {}),
    });
    return handoffJson({ click, event: body.consentCaptured === true ? 'handoff.disclaimer.accepted' : 'handoff.clicked' }, 201);
  } catch (error) {
    return handoffJson({ error: error instanceof Error ? error.message : 'Handoff click could not be logged', code: 'VALIDATION' }, 400);
  }
}
