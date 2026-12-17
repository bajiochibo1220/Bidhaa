import { authenticateAIRequest, aiStore, chatJson, unauthorizedResponse } from '../_runtime';

export function GET(request: Request): Response {
  const user = authenticateAIRequest(request);
  if (!user) return unauthorizedResponse();
  return chatJson({ chats: aiStore.listThreads(user.userId) });
}
