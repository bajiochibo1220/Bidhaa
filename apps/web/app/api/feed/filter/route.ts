export function GET(): Response {
  return Response.json({
    categories: 'all',
    types: ['all', 'posts', 'products', 'services', 'jobs', 'events', 'articles', 'properties', 'scholarships', 'courses', 'produce', 'equipment', 'reels', 'live'],
    sources: ['all', 'businesses', 'users', 'verified'],
    locations: ['nearby', 'city', 'landmark'],
  });
}
