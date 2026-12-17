import { GET as getCategoryDirectory } from '../aggregation/[category]/route.ts';

export function GET(request: Request): Promise<Response> | Response {
  const category = new URL(request.url).searchParams.get('category');
  if (!category) return Response.json({ error: 'A category is required', code: 'VALIDATION' }, { status: 400 });
  return getCategoryDirectory(request, { params: Promise.resolve({ category }) });
}
