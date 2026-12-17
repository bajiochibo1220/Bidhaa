import { authenticateAIRequest, aiStore, chatJson, forbiddenResponse, unauthorizedResponse } from '../../../_runtime';

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const user = authenticateAIRequest(request);
  if (!user) return unauthorizedResponse();
  const params = await context.params;
  let body: { title?: unknown };
  try {
    body = await request.json();
  } catch {
    return chatJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  if (typeof body.title !== 'string' || !body.title.trim()) {
    return chatJson({ error: 'Chat title is required', code: 'VALIDATION' }, 400);
  }
  try {
    return chatJson({ chat: aiStore.renameThread(params.id, user.userId, body.title) });
  } catch {
    return forbiddenResponse();
  }
}
