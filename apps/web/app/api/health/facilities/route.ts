import { createDatabaseClient } from '@bidhaalink/database';

export async function GET(request: Request): Promise<Response> {
  if (!process.env.DATABASE_URL) {
    return Response.json({ error: 'DATABASE_URL is required', code: 'HEALTH_DATABASE_UNCONFIGURED' }, { status: 503 });
  }
  const url = new URL(request.url);
  const query = url.searchParams.get('q')?.trim();
  const type = url.searchParams.get('type')?.trim();
  try {
    const database = createDatabaseClient();
    const facilities = await database.healthFacility.findMany({
      where: {
        status: 'active',
        verified: true,
        ...(type ? { type } : {}),
        ...(query ? {
          OR: [
            { name: { contains: query, mode: 'insensitive' } },
            { about: { contains: query, mode: 'insensitive' } },
          ],
        } : {}),
      },
      orderBy: { name: 'asc' },
      take: 50,
    });
    return Response.json({
      facilities: facilities.map((facility) => ({
        id: facility.id,
        name: facility.name,
        type: facility.type,
        verified: facility.verified,
        languages: facility.languages,
        insuranceAccepted: facility.insuranceAccepted,
        priceVisibility: facility.priceVisibility,
        source: 'verified-directory',
      })),
    });
  } catch (error) {
    return Response.json({ error: 'Health facilities could not be loaded', code: 'HEALTH_UNAVAILABLE', detail: error instanceof Error ? error.message : undefined }, { status: 500 });
  }
}
