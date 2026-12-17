import { authenticateAIRequest, aiStore, chatJson, forbiddenResponse, unauthorizedResponse } from '../../_runtime';

export function GET(request: Request, context: { params: Promise<{ id: string }> }): Response | Promise<Response> {
  const user = authenticateAIRequest(request);
  if (!user) return unauthorizedResponse();
  return context.params.then((params) => {
    const thread = aiStore.getThread(params.id, user.userId);
    if (!thread) return forbiddenResponse();
    return chatJson({ chat: thread, messages: aiStore.listMessages(params.id, user.userId) });
  });
}

export function DELETE(request: Request, context: { params: Promise<{ id: string }> }): Response | Promise<Response> {
  const user = authenticateAIRequest(request);
  if (!user) return unauthorizedResponse();
  return context.params.then((params) => {
    if (!aiStore.getThread(params.id, user.userId)) return forbiddenResponse();
    aiStore.deleteThread(params.id, user.userId);
    return chatJson({ deleted: true, chatId: params.id });
  });
}
