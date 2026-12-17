import { authenticateQuoteRequest, quoteEngine, quoteJson } from '../../_runtime';

export async function GET(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const user = authenticateQuoteRequest(request);
  if (!user) return quoteJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  const { id } = await context.params;
  const quote = quoteEngine.getQuote(id, user.userId);
  if (!quote) return quoteJson({ error: 'Quote is missing or unauthorized', code: 'FORBIDDEN' }, 403);
  return quoteJson({ status: 'blocked', reason: 'pdf-export-runtime-unconfigured', quoteId: quote.quoteId }, 409);
}
