import { authenticateQuoteRequest, quoteEngine, quoteJson } from '../_runtime';

export async function GET(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const user = authenticateQuoteRequest(request);
  if (!user) return quoteJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  const { id } = await context.params;
  const quote = quoteEngine.getQuote(id, user.userId);
  return quote ? quoteJson({ quote }) : quoteJson({ error: 'Quote is missing or unauthorized', code: 'FORBIDDEN' }, 403);
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const user = authenticateQuoteRequest(request);
  if (!user) return quoteJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  const { id } = await context.params;
  let body: { itemId?: unknown; quantity?: unknown; removeItemId?: unknown };
  try {
    body = await request.json();
  } catch {
    return quoteJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  try {
    if (typeof body.itemId === 'string' && typeof body.quantity === 'number') {
      return quoteJson({ quote: quoteEngine.adjustQuantity(id, user.userId, body.itemId, body.quantity) });
    }
    if (typeof body.removeItemId === 'string') {
      return quoteJson({ quote: quoteEngine.removeItem(id, user.userId, body.removeItemId) });
    }
    return quoteJson({ error: 'quantity or removeItemId is required', code: 'VALIDATION' }, 400);
  } catch (error) {
    return quoteJson({ error: error instanceof Error ? error.message : 'Quote update failed', code: 'FORBIDDEN' }, 403);
  }
}
