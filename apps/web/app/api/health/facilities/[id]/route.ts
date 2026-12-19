import { createDatabaseClient } from '@bidhaalink/database';

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  if (!process.env.DATABASE_URL) {
    return Response.json({ error: 'Health directory is unavailable', code: 'HEALTH_DATABASE_UNCONFIGURED' }, { status: 503 });
  }
  const { id } = await context.params;
  try {
    const database = createDatabaseClient();
    const facility = await database.healthFacility.findUnique({
      where: { id, status: 'active', verified: true, isDemo: false },
      include: { departments: true, providers: true, services: true, technologies: true, handoffs: true, warnings: true, camps: true, reviews: true, jobs: true },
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
        paymentMethods: facility.paymentMethods,
        referralPolicy: facility.referralPolicy,
        referralContact: facility.referralContact,
        referralRequirements: facility.referralRequirements,
        emergencyPhone: facility.emergencyPhone,
        emergencyServices: facility.emergencyServices,
        open24Hours: facility.open24Hours,
        ambulanceAvailable: facility.ambulanceAvailable,
        facilityFeatures: facility.facilityFeatures,
        logoUrl: facility.logoUrl,
        coverUrl: facility.coverUrl,
        gallery: facility.gallery,
        priceVisibility: facility.priceVisibility,
        departments: facility.departments.filter((item) => item.status === 'active').map(({ id: itemId, name, type, description, location, hours }) => ({ id: itemId, name, type, description, location, hours })),
        providers: facility.providers.filter((item) => item.status === 'active').map(({ id: itemId, name, title, credentials, specialty, subSpecialty, qualifications, experienceYears, languages, priceRange, bio, photoUrl, videoUrl, rating, reviewsCount }) => ({ id: itemId, name, title, credentials, specialty, subSpecialty, qualifications, experienceYears, languages, priceRange, bio, photoUrl, videoUrl, rating, reviewsCount })),
        services: facility.services.filter((item) => item.status === 'active').map(({ id: itemId, name, description, duration, price, currency, priceVisibility, preparation, whatToExpect, risks, benefits, alternatives, requirements, recovery, images, videos }) => ({ id: itemId, name, description, duration, price, currency, priceVisibility, preparation, whatToExpect, risks, benefits, alternatives, requirements, recovery, images, videos })),
        technologies: facility.technologies.filter((item) => item.status === 'active').map(({ id: itemId, name, category, description, conditionsTreated, howItWorks, benefits, risks, preparation, duration, recovery, images, videos, requirements }) => ({ id: itemId, name, category, description, conditionsTreated, howItWorks, benefits, risks, preparation, duration, recovery, images, videos, requirements })),
        handoffs: facility.handoffs.filter((item) => item.active).map(({ id: itemId, title, description, url, category, disclaimerRequired }) => ({ id: itemId, title, description, url, category, disclaimerRequired })),
        warnings: facility.warnings.filter((item) => item.status === 'active' && (!item.expiresAt || item.expiresAt > new Date())).map(({ id: itemId, type, severity, title, description, area, publishedAt, expiresAt }) => ({ id: itemId, type, severity, title, description, area, publishedAt, expiresAt })),
        camps: facility.camps.filter((item) => item.status === 'upcoming' && item.date > new Date()).map(({ id: itemId, name, description, date, endDate, locationId, servicesOffered, free, registrationRequired, registrationUrl }) => ({ id: itemId, name, description, date, endDate, locationId, servicesOffered, free, registrationRequired, registrationUrl })),
        reviews: facility.reviews.filter((item) => item.verified).map(({ id: itemId, rating, title, text, response, responseAt, createdAt }) => ({ id: itemId, rating, title, text, response, responseAt, createdAt })),
        jobs: facility.jobs.filter((item) => item.status === 'active').map(({ id: itemId, title, type, description, requirements, responsibilities, benefits, location, salaryRange, deadline, applyMethod, contactEmail }) => ({ id: itemId, title, type, description, requirements, responsibilities, benefits, location, salaryRange, deadline, applyMethod, contactEmail })),
        source: 'verified-directory',
      },
    });
  } catch {
    return Response.json({ error: 'Health facility could not be loaded', code: 'HEALTH_UNAVAILABLE' }, { status: 500 });
  }
}
