import { matchHealthNeed } from '../../../../../../domains/health/src/public-information/index.ts';

export async function POST(request: Request): Promise<Response> {
  let body: { query?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 });
  }
  if (typeof body.query !== 'string' || !body.query.trim()) {
    return Response.json({ error: 'Health need query is required', code: 'VALIDATION' }, { status: 400 });
  }
  return Response.json({
    query: body.query,
    matches: matchHealthNeed(body.query),
    disclaimer: 'Discovery suggestions only; not diagnosis or emergency triage.',
  });
}
