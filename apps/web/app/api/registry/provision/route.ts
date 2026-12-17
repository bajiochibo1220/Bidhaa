export function POST(): Response {
  return Response.json({
    error: 'Trusted server-side registry authorization is not configured',
    code: 'AUTH_UNCONFIGURED',
  }, { status: 503 });
}
