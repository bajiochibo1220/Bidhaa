import { createDatabaseClient } from '@bidhaalink/database';
import { getBusinessCategoryConfig, parseBusinessCategoryConfig } from '../../../../../../packages/shared-kernel/src/business-category-config/index.ts';

export async function GET(request: Request): Promise<Response> {
  if (!process.env.DATABASE_URL) {
    return Response.json({ error: 'DATABASE_URL is required', code: 'HEALTH_DATABASE_UNCONFIGURED' }, { status: 503 });
  }
  const url = new URL(request.url);
  const query = url.searchParams.get('q')?.trim().slice(0, 120);
  const type = url.searchParams.get('type')?.trim();
  const ownership = url.searchParams.get('ownership')?.trim();
  const location = url.searchParams.get('location')?.trim().slice(0, 120);
  try {
    const database = createDatabaseClient();
    const categoryRecord = await database.businessCategoryConfigRecord.findUnique({ where: { categoryId: 'health' }, select: { config: true } });
    const config = parseBusinessCategoryConfig('health', categoryRecord?.config) ?? getBusinessCategoryConfig('health')!;
    if (type && !config.subTypes.includes(type) || ownership && !config.ownershipOptions.includes(ownership)) return Response.json({ error: 'Choose a valid Health facility filter', code: 'VALIDATION' }, { status: 400 });
    const facilities = await database.healthFacility.findMany({
      where: {
        status: 'active',
        verified: true,
        isDemo: false,
        ...(type ? { type } : {}),
        ...(ownership ? { publicPrivate: ownership } : {}),
        ...(query ? {
          OR: [
            { name: { contains: query, mode: 'insensitive' } },
            { about: { contains: query, mode: 'insensitive' } },
            { locationId: { contains: query, mode: 'insensitive' } },
            { type: { contains: query, mode: 'insensitive' } },
          ],
        } : {}),
        ...(location ? { locationId: { contains: location, mode: 'insensitive' } } : {}),
      },
      orderBy: { name: 'asc' },
      take: 50,
    });
    return Response.json({
      facilities: facilities.map((facility) => ({
        id: facility.id,
        name: facility.name,
        type: facility.type,
        ownership: facility.publicPrivate,
        location: facility.locationId,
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
