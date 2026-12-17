import { authenticateMatchRequest, matchJson } from '../_runtime';

export async function POST(request: Request): Promise<Response> {
  const user = authenticateMatchRequest(request);
  if (!user) return matchJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  let body: { consent?: unknown; channels?: unknown; frequency?: unknown };
  try {
    body = await request.json();
  } catch {
    return matchJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  if (typeof body.consent !== 'boolean') return matchJson({ error: 'consent must be a boolean', code: 'VALIDATION' }, 400);
  if (!Array.isArray(body.channels) || body.channels.some((channel) => typeof channel !== 'string')) return matchJson({ error: 'channels must be a string array', code: 'VALIDATION' }, 400);
  if (body.frequency !== 'immediate' && body.frequency !== 'daily' && body.frequency !== 'weekly') return matchJson({ error: 'frequency is invalid', code: 'VALIDATION' }, 400);
  return matchJson({
    status: body.consent ? 'staged-unconfigured' : 'notified-off',
    event: 'match.notified',
    message: 'No live notification provider is configured. No notification was sent.',
  }, 200);
}
