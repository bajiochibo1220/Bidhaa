export function GET(request: Request, context: { params: Promise<{ username: string }> }): Promise<Response> {
  return context.params.then(({ username }) => Response.json({
    profile: null,
    username,
    status: 'unconfigured',
    message: 'Live user profile provider is not configured.',
  }, { status: 503 }));
}
