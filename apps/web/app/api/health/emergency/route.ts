import { detectHealthEmergency } from '../../../../../../domains/health/src/public-information/index.ts';

export async function POST(request: Request): Promise<Response> {
  let body: { query?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 });
  }
  if (typeof body.query !== 'string' || !body.query.trim()) {
    return Response.json({ error: 'Emergency description is required', code: 'VALIDATION' }, { status: 400 });
  }
  const emergency = detectHealthEmergency(body.query);
  return Response.json({
    emergency,
    sos: emergency,
    nearestErProviderConfigured: false,
    ambulanceProviderConfigured: false,
    message: 'If this is life-threatening, contact your local emergency number immediately.',
  }, { status: emergency ? 200 : 202 });
}
