import { authenticateQuoteRequest, quoteEngine, quoteJson } from '../../_runtime';

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const user = authenticateQuoteRequest(request);
  if (!user) return quoteJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  const { id } = await context.params;
  try {
    const quote = quoteEngine.shareQuote(id, user.userId, crypto.randomUUID(), `/quotes/${id}`, new Date().toISOString());
    return quoteJson({ quote, event: 'quote.shared' }, 201);
  } catch (error) {
    return quoteJson({ error: error instanceof Error ? error.message : 'Quote share failed', code: 'FORBIDDEN' }, 403);
  }
}
