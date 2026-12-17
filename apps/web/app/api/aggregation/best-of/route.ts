export async function POST(_request: Request): Promise<Response> {
  return Response.json({
    error: 'Best-of curation is disabled until trusted server-side admin authentication is configured',
    code: 'AUTH_UNCONFIGURED',
  }, { status: 503 });
}
