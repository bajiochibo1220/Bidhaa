export async function POST(request: Request): Promise<Response> {
  if (!request.headers.get('x-bidhaalink-user-id')) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  return Response.json({ error: 'Ticket and payment providers are not configured', code: 'TICKET_UNCONFIGURED', event: 'feed.ticket.blocked' }, { status: 503 });
}
