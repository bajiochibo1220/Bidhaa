import { authenticateMatchRequest, findLocalMatches, matchJson } from '../_runtime';

export async function POST(request: Request): Promise<Response> {
  const user = authenticateMatchRequest(request);
  if (!user) return matchJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  let body: { text?: unknown; targetType?: unknown };
  try {
    body = await request.json();
  } catch {
    return matchJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  const targetTypes = ['business', 'product', 'service', 'job', 'course', 'person', 'opportunity'];
  if (typeof body.text !== 'string') return matchJson({ error: 'text must be a string', code: 'VALIDATION' }, 400);
  if (typeof body.targetType !== 'string' || !targetTypes.includes(body.targetType)) return matchJson({ error: 'targetType is invalid', code: 'VALIDATION' }, 400);
  try {
    const matches = findLocalMatches(user.userId, body.text, body.targetType as 'business');
    const emergency = /\b(chest pain|suicide|bleeding|can't breathe|cannot breathe)\b/i.test(body.text);
    return matchJson({
      matches,
      event: 'match.found',
      ...(emergency ? { sos: { emergencyId: 'sos', nearestErEnabled: false, action: 'Call local emergency services immediately' } } : {}),
    });
  } catch (error) {
    return matchJson({ error: error instanceof Error ? error.message : 'Matching failed', code: 'VALIDATION' }, 400);
  }
}
