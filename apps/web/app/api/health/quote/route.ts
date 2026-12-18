import { calculateHealthQuote } from '../../../../../../domains/health/src/public-information/index.ts';

export async function POST(request: Request): Promise<Response> {
  let body: { items?: unknown; insuranceCoverage?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 });
  }
  if (!Array.isArray(body.items) || body.items.some((item) => typeof item !== 'object' || item === null)) {
    return Response.json({ error: 'Quote items are required', code: 'VALIDATION' }, { status: 400 });
  }
  const items = body.items as readonly { name?: unknown; amount?: unknown }[];
  if (items.some((item) => typeof item.name !== 'string' || typeof item.amount !== 'number' || item.amount < 0)) {
    return Response.json({ error: 'Each quote item requires name and a non-negative amount', code: 'VALIDATION' }, { status: 400 });
  }
  const insuranceCoverage = typeof body.insuranceCoverage === 'number' ? body.insuranceCoverage : 0;
  const quote = calculateHealthQuote(
    items.map((item) => ({ name: item.name as string, amount: item.amount as number })),
    insuranceCoverage,
  );
  return Response.json({
    quote,
    currency: 'KES',
    paymentProviderConfigured: false,
    status: 'demo_estimate',
  });
}
