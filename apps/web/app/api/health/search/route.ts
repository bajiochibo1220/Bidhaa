import { createDatabaseClient } from '@bidhaalink/database';

export async function GET(request: Request): Promise<Response> {
  if (!process.env.DATABASE_URL) {
    return Response.json({ error: 'DATABASE_URL is required', code: 'HEALTH_DATABASE_UNCONFIGURED' }, { status: 503 });
  }
  const url = new URL(request.url);
  const query = url.searchParams.get('q')?.trim() ?? '';
  try {
    const database = createDatabaseClient();
    const facilities = await database.healthFacility.findMany({
      where: query ? { OR: [{ name: { contains: query, mode: 'insensitive' } }, { about: { contains: query, mode: 'insensitive' } }] } : {},
      take: 20,
    });
    const services = await database.healthService.findMany({
      where: query ? { OR: [{ name: { contains: query, mode: 'insensitive' } }, { description: { contains: query, mode: 'insensitive' } }] } : {},
      take: 20,
    });
    const providers = await database.healthProvider.findMany({
      where: query ? { OR: [{ name: { contains: query, mode: 'insensitive' } }, { specialty: { contains: query, mode: 'insensitive' } }] } : {},
      take: 20,
    });
    return Response.json({
      query,
      facilities,
      services,
      providers,
      source: 'demo',
      disclaimer: 'Demo discovery results only; not medical advice or clinical availability.',
    });
  } catch {
    return Response.json({ error: 'Health search is unavailable', code: 'HEALTH_UNAVAILABLE' }, { status: 500 });
  }
}
