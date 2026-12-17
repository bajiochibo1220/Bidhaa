import { authenticateAIRequest, aiStore, chatJson, forbiddenResponse, unauthorizedResponse } from '../../../_runtime';

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const user = authenticateAIRequest(request);
  if (!user) return unauthorizedResponse();
  const params = await context.params;
  try {
    const exported = aiStore.exportThread(params.id, user.userId);
    return new Response(exported, {
      status: 200,
      headers: {
        'content-type': 'application/json',
        'content-disposition': `attachment; filename="chat-${params.id}.json"`,
      },
    });
  } catch {
    return chatJson({ error: 'Chat is missing or unauthorized', code: 'FORBIDDEN' }, 403);
  }
}
