import {
  authenticateAIRequest,
  chatJson,
  forbiddenResponse,
  processChatTurn,
  unauthorizedResponse,
} from '../_runtime';

export async function POST(request: Request): Promise<Response> {
  const user = authenticateAIRequest(request);
  if (!user) return unauthorizedResponse();

  let body: { content?: unknown; threadId?: unknown; attachments?: unknown };
  try {
    body = await request.json();
  } catch {
    return chatJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  if (typeof body.content !== 'string' || !body.content.trim()) {
    return chatJson({ error: 'Message content is required', code: 'VALIDATION' }, 400);
  }
  if (body.threadId !== undefined && typeof body.threadId !== 'string') {
    return chatJson({ error: 'threadId must be a string', code: 'VALIDATION' }, 400);
  }
  if (body.attachments !== undefined && (!Array.isArray(body.attachments) || body.attachments.some((item) => typeof item !== 'string'))) {
    return chatJson({ error: 'attachments must be an array of file names', code: 'VALIDATION' }, 400);
  }

  try {
    const payload = processChatTurn({
      request,
      user,
      content: body.content,
      ...(typeof body.threadId === 'string' ? { threadId: body.threadId } : {}),
      ...(Array.isArray(body.attachments) ? { attachments: body.attachments as readonly string[] } : {}),
    });
    if (request.headers.get('accept')?.includes('text/event-stream')) {
      const encoder = new TextEncoder();
      const chunks = typeof payload.richResponse === 'object' && 'text' in payload.richResponse
        ? payload.richResponse.text.match(/.{1,24}/gs)?.slice(0, 20) ?? [payload.richResponse.text]
        : [JSON.stringify(payload.richResponse)];
      const stream = new ReadableStream({
        start(controller) {
          controller.enqueue(encoder.encode(`event: meta\ndata: ${JSON.stringify({ threadId: payload.thread.threadId, event: payload.event })}\n\n`));
          for (const chunk of chunks) {
            controller.enqueue(encoder.encode(`event: chunk\ndata: ${JSON.stringify({ text: chunk })}\n\n`));
          }
          controller.enqueue(encoder.encode(`event: done\ndata: ${JSON.stringify({ event: payload.event, richResponse: payload.richResponse })}\n\n`));
          controller.close();
        },
      });
      return new Response(stream, { headers: { 'content-type': 'text/event-stream; charset=utf-8', 'cache-control': 'no-store' } });
    }
    return chatJson({
      threadId: payload.thread.threadId,
      event: payload.event,
      richResponse: payload.richResponse,
      userMessage: payload.userMessage,
      assistantMessage: payload.assistantMessage,
    }, 201);
  } catch (error) {
    if (error instanceof TypeError) return chatJson({ error: error.message, code: 'VALIDATION' }, 400);
    return forbiddenResponse();
  }
}
