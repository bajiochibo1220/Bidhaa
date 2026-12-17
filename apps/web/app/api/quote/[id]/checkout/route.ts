import { authenticateQuoteRequest, quoteEngine, quoteJson } from '../../_runtime';

export async function POST(request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const user = authenticateQuoteRequest(request);
  if (!user) return quoteJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  const { id } = await context.params;
  let body: { method?: unknown };
  try {
    body = await request.json();
  } catch {
    return quoteJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  if (body.method !== 'wallet' && body.method !== 'mpesa' && body.method !== 'insurance' && body.method !== 'financing' && body.method !== 'split') {
    return quoteJson({ error: 'Checkout method is invalid', code: 'VALIDATION' }, 400);
  }
  try {
    if (body.method === 'split') return quoteJson({ status: 'blocked', reason: 'live-payment-runtime-unconfigured', quoteId: id }, 409);
    return quoteJson(quoteEngine.checkoutQuote(id, user.userId, body.method), 409);
  } catch (error) {
    return quoteJson({ error: error instanceof Error ? error.message : 'Checkout failed', code: 'FORBIDDEN' }, 403);
  }
}
