export async function POST(request: Request): Promise<Response> {
  if (!request.headers.get('x-bidhaalink-user-id')) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  return Response.json({ error: 'Booking provider and calendar adapter are not configured', code: 'BOOKING_UNCONFIGURED', event: 'feed.booking.blocked' }, { status: 503 });
}
