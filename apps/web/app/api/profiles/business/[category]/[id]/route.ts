export function GET(request: Request, context: { params: Promise<{ category: string; id: string }> }): Promise<Response> {
  return context.params.then(({ category, id }) => Response.json({
    profile: null,
    category,
    id,
    status: 'unconfigured',
    message: 'Live public business profile provider is not configured.',
  }, { status: 503 }));
}
