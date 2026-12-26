import { GET as searchFeed } from '../route';

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const query = url.searchParams.get('q')?.trim() ?? '';
  if (!query || query.length > 120) {
    return Response.json({ error: 'Feed search must contain 1-120 characters.', code: 'VALIDATION' }, { status: 400 });
  }
  url.searchParams.delete('q');
  url.searchParams.set('query', query);
  return searchFeed(new Request(url, { headers: request.headers }));
}
