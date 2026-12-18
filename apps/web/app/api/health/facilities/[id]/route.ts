import { createDatabaseClient } from '@bidhaalink/database';

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  const { id } = await context.params;
  try {
    const database = createDatabaseClient();
    const facility = await database.healthFacility.findUnique({
      where: { id },
      include: { departments: true, providers: true, services: true, technologies: true, handoffs: true, camps: true, reviews: true, jobs: true },
    });
    if (!facility) return Response.json({ error: 'Health facility not found', code: 'NOT_FOUND' }, { status: 404 });
    return Response.json({ facility: { ...facility, source: 'demo' } });
  } catch {
    return Response.json({ error: 'Health facility could not be loaded', code: 'HEALTH_UNAVAILABLE' }, { status: 500 });
  }
}
