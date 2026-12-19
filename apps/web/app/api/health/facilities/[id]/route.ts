import { createDatabaseClient } from '@bidhaalink/database';

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  if (!process.env.DATABASE_URL) {
    return Response.json({ error: 'Health directory is unavailable', code: 'HEALTH_DATABASE_UNCONFIGURED' }, { status: 503 });
  }
  const { id } = await context.params;
  try {
    const database = createDatabaseClient();
    const facility = await database.healthFacility.findUnique({
      where: { id, status: 'active', verified: true },
      include: { departments: true, providers: true, services: true, technologies: true, handoffs: true, camps: true, reviews: true, jobs: true },
    });
    if (!facility) return Response.json({ error: 'Health facility not found', code: 'NOT_FOUND' }, { status: 404 });
    return Response.json({
      facility: {
        id: facility.id,
        name: facility.name,
        type: facility.type,
        publicPrivate: facility.publicPrivate,
        verified: facility.verified,
        vision: facility.vision,
        mission: facility.mission,
        about: facility.about,
        history: facility.history,
        locationId: facility.locationId,
        contactPhone: facility.contactPhone,
        contactEmail: facility.contactEmail,
        contactWhatsApp: facility.contactWhatsApp,
        website: facility.website,
        hours: facility.hours,
        languages: facility.languages,
        insuranceAccepted: facility.insuranceAccepted,
        logoUrl: facility.logoUrl,
        coverUrl: facility.coverUrl,
        gallery: facility.gallery,
        priceVisibility: facility.priceVisibility,
        departments: facility.departments.filter((item) => item.status === 'active').map(({ id: itemId, name, type, description, location, hours }) => ({ id: itemId, name, type, description, location, hours })),
        providers: facility.providers.filter((item) => item.status === 'active').map(({ id: itemId, name, title, credentials, specialty, subSpecialty, qualifications, experienceYears, languages, priceRange, bio, photoUrl, videoUrl, rating, reviewsCount }) => ({ id: itemId, name, title, credentials, specialty, subSpecialty, qualifications, experienceYears, languages, priceRange, bio, photoUrl, videoUrl, rating, reviewsCount })),
        services: facility.services.filter((item) => item.status === 'active').map(({ id: itemId, name, description, duration, price, currency, priceVisibility, preparation, whatToExpect, risks, benefits, alternatives, requirements, recovery, images, videos }) => ({ id: itemId, name, description, duration, price, currency, priceVisibility, preparation, whatToExpect, risks, benefits, alternatives, requirements, recovery, images, videos })),
        technologies: facility.technologies.filter((item) => item.status === 'active').map(({ id: itemId, name, category, description, conditionsTreated, howItWorks, benefits, risks, preparation, duration, recovery, images, videos, requirements }) => ({ id: itemId, name, category, description, conditionsTreated, howItWorks, benefits, risks, preparation, duration, recovery, images, videos, requirements })),
        source: 'verified-directory',
      },
    });
  } catch {
    return Response.json({ error: 'Health facility could not be loaded', code: 'HEALTH_UNAVAILABLE' }, { status: 500 });
  }
}
