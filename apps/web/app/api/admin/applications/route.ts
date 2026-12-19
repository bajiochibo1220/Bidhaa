import { createDatabaseClient } from '@bidhaalink/database';
import { getBusinessCategoryConfig, parseBusinessCategoryConfig } from '../../../../../../packages/shared-kernel/src/business-category-config/index.ts';

function admin(request: Request): string | null {
  return request.headers.get('x-bidhaalink-role')?.trim() === 'admin' ? request.headers.get('x-bidhaalink-user-id')?.trim() || null : null;
}

export async function GET(request: Request): Promise<Response> {
  const actorId = admin(request);
  if (!actorId) return Response.json({ error: 'Administrator access is required.' }, { status: 403 });
  try {
    const applications = await createDatabaseClient().businessApplication.findMany({ where: { status: { in: ['submitted', 'pending_review'] } }, orderBy: { createdAt: 'asc' }, take: 100, select: { id: true, ownerAccountId: true, category: true, subType: true, ownership: true, answers: true, documentRefs: true, status: true, createdAt: true, owner: { select: { fullName: true, email: true, phoneE164: true } } } });
    return Response.json({ applications });
  } catch { return Response.json({ error: 'Verification queue could not be loaded.' }, { status: 503 }); }
}

export async function PATCH(request: Request): Promise<Response> {
  const actorId = admin(request);
  if (!actorId) return Response.json({ error: 'Administrator access is required.' }, { status: 403 });
  let body: { id?: unknown; decision?: unknown; reason?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON.' }, { status: 400 }); }
  if (typeof body.id !== 'string' || !['approved', 'rejected', 'more_information'].includes(String(body.decision)) || typeof body.reason !== 'string' || body.reason.trim().length < 4 || body.reason.length > 1000) return Response.json({ error: 'Choose a decision and add a short review note.' }, { status: 400 });
  const reason = body.reason.trim();
  try {
    const database = createDatabaseClient();
    const status = body.decision === 'approved' ? 'approved' : body.decision === 'rejected' ? 'rejected' : 'more_information';
    const application = await database.$transaction(async (transaction) => {
      const current = await transaction.businessApplication.findUnique({ where: { id: body.id as string } });
      if (!current || !['submitted', 'pending_review'].includes(current.status)) return null;
      const record = await transaction.businessCategoryConfigRecord.findUnique({ where: { categoryId: current.category }, select: { config: true } });
      const config = parseBusinessCategoryConfig(current.category, record?.config) ?? getBusinessCategoryConfig(current.category);
      if (!config) return null;
      if (status === 'approved' && config.requiresApproval) {
        const publicIds = current.documentRefs.filter((ref) => ref.startsWith('cloudinary:')).map((ref) => ref.slice('cloudinary:'.length));
        const documents = publicIds.length ? await transaction.businessVerificationDocument.findMany({ where: { applicationId: current.id, ownerAccountId: current.ownerAccountId, publicId: { in: publicIds } }, select: { publicId: true } }) : [];
        if (publicIds.length !== current.documentRefs.length || documents.length !== current.documentRefs.length || documents.length < config.requiredDocuments.length) throw new Error('Required verification documents are not stored.');
      }
      const result = await transaction.businessApplication.updateMany({ where: { id: body.id as string, status: { in: ['submitted', 'pending_review'] } }, data: { status, reviewedBy: actorId, reviewedAt: new Date() } });
      if (result.count !== 1) return null;
      const reviewed = await transaction.businessApplication.findUniqueOrThrow({ where: { id: body.id as string }, select: { id: true, ownerAccountId: true, category: true, status: true } });
      if (status === 'approved') {
        const values = typeof current.answers === 'object' && current.answers !== null && !Array.isArray(current.answers) ? current.answers as Record<string, unknown> : {};
        const businessName = typeof values.businessName === 'string' ? values.businessName : 'Business';
        const town = typeof values.town === 'string' ? values.town : 'Kenya';
        const region = typeof values.county === 'string' ? values.county : null;
        const phone = typeof values.publicPhone === 'string' ? values.publicPhone : null;
        const email = typeof values.email === 'string' ? values.email : null;
        const description = typeof values.description === 'string' ? values.description : null;
        await transaction.directoryEntityRecord.upsert({ where: { id: current.id }, create: { id: current.id, ownerAccountId: current.ownerAccountId, name: businessName, description, category: current.category, location: town, countryName: 'Kenya', countryCode: 'KE', region, rating: 0, specialties: [current.subType ?? current.category], attributes: current.answers as object, availability: 'available', verification: 'verified', isPublished: true, isDemo: false }, update: { name: businessName, description, location: town, region, attributes: current.answers as object, verification: 'verified', isPublished: true } });
        if (current.category === 'health') {
          const stringList = (key: string) => typeof values[key] === 'string' ? (values[key] as string).split(',').map((item) => item.trim()).filter(Boolean).slice(0, 30) : [];
          const yes = (key: string) => typeof values[key] === 'string' && ['yes', 'true', 'available', '24/7'].includes((values[key] as string).trim().toLowerCase());
          const healthProfile = {
            name: businessName, type: current.subType ?? 'other', publicPrivate: current.ownership ?? 'private', verified: true, isDemo: false,
            about: description, mission: typeof values.mission === 'string' ? values.mission : null, vision: typeof values.vision === 'string' ? values.vision : null,
            locationId: [town, region].filter(Boolean).join(', '), contactPhone: phone, contactWhatsApp: typeof values.whatsapp === 'string' ? values.whatsapp : null, contactEmail: email,
            emergencyPhone: typeof values['Emergency phone'] === 'string' ? values['Emergency phone'] : null,
            emergencyServices: stringList('Emergency services'), open24Hours: yes('Open 24/7'), ambulanceAvailable: yes('Ambulance available'),
            referralPolicy: typeof values['Referral policy'] === 'string' ? values['Referral policy'] : null, referralContact: typeof values['Referral contact'] === 'string' ? values['Referral contact'] : null,
            referralRequirements: stringList('Referral requirements'), insuranceAccepted: stringList('Accepted insurance'), paymentMethods: stringList('Payment methods'),
            facilityFeatures: stringList('Facilities and access'), ...(typeof values['Opening hours'] === 'string' ? { hours: { summary: values['Opening hours'] } } : {}),
            status: 'active',
          };
          await transaction.healthFacility.upsert({ where: { id: current.id }, create: { id: current.id, ownerAccountId: current.ownerAccountId, ...healthProfile }, update: healthProfile });
        }
      }
      await transaction.auditLog.create({ data: { id: crypto.randomUUID(), actorId, actorType: 'admin', action: `business.application.${status}`, entityType: 'BusinessApplication', entityId: reviewed.id, category: reviewed.category, changes: { status }, metadata: { reason } } });
      return reviewed;
    });
    if (!application) return Response.json({ error: 'This application is no longer awaiting review.' }, { status: 409 });
    return Response.json({ application });
  } catch { return Response.json({ error: 'The application could not be updated.' }, { status: 503 }); }
}
