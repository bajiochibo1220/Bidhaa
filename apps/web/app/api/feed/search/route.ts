import { GET as searchEverything } from '../../search/route';

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  url.searchParams.set('mode', 'all');
  return searchEverything(new Request(url, { headers: request.headers }));
}
