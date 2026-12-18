import { validateHealthReview } from '../../../../../../domains/health/src/public-information/index.ts';

export async function POST(request: Request): Promise<Response> {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  if (!userId) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  let body: { rating?: unknown; text?: unknown; verified?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 });
  }
  if (typeof body.rating !== 'number' || typeof body.text !== 'string') {
    return Response.json({ error: 'Rating and review text are required', code: 'VALIDATION' }, { status: 400 });
  }
  try {
    validateHealthReview({ rating: body.rating, text: body.text, verified: body.verified === true });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : 'Invalid review', code: 'VALIDATION' }, { status: 400 });
  }
  return Response.json({
    error: 'Verified Health review persistence is not configured',
    code: 'HEALTH_REVIEW_PROVIDER_UNCONFIGURED',
  }, { status: 503 });
}
