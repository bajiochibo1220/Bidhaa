import { randomUUID } from 'node:crypto';
import { createDatabaseClient } from '@bidhaalink/database';
import { getBusinessCategoryConfig, parseBusinessCategoryConfig } from '../../../../../packages/shared-kernel/src/business-category-config/index.ts';
import { DEFAULT_CATEGORIES } from '../../../../../packages/shared-kernel/src/category-registry/index.ts';
import { normalizeKenyanPhone } from '../auth/_runtime';

function identity(request: Request): { id: string; role: string } | null {
  const id = request.headers.get('x-bidhaalink-user-id')?.trim(); const role = request.headers.get('x-bidhaalink-role')?.trim();
  return id && (role === 'public' || role === 'provider') ? { id, role } : null;
}

export async function GET(request: Request): Promise<Response> {
  const actor = identity(request);
  if (!actor) return Response.json({ error: 'Sign in to continue.', code: 'UNAUTHORIZED' }, { status: 401 });
  try {
    const applications = await createDatabaseClient().businessApplication.findMany({ where: { ownerAccountId: actor.id }, orderBy: { updatedAt: 'desc' }, take: 20 });
    return Response.json({ applications });
  } catch { return Response.json({ error: 'Your business applications could not be loaded.' }, { status: 503 }); }
}

export async function POST(request: Request): Promise<Response> {
  const actor = identity(request);
  if (!actor) return Response.json({ error: 'Sign in to register a business.', code: 'UNAUTHORIZED' }, { status: 401 });
  let body: { id?: unknown; category?: unknown; subType?: unknown; ownership?: unknown; answers?: unknown; submit?: unknown; documentRefs?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON.' }, { status: 400 }); }
  if (typeof body.category !== 'string' || !DEFAULT_CATEGORIES.some((category) => category.slug === body.category)) return Response.json({ error: 'Choose a valid business category.' }, { status: 400 });
  const fallbackConfig = getBusinessCategoryConfig(body.category)!;
  let database: ReturnType<typeof createDatabaseClient>;
  let config = fallbackConfig;
  try {
    database = createDatabaseClient();
    const record = await database.businessCategoryConfigRecord.findUnique({ where: { categoryId: body.category }, select: { config: true } });
    if (record) config = parseBusinessCategoryConfig(body.category, record.config) ?? fallbackConfig;
  } catch { return Response.json({ error: 'Business registration settings are temporarily unavailable.' }, { status: 503 }); }
  if (body.subType !== undefined && (typeof body.subType !== 'string' || !config.subTypes.includes(body.subType))) return Response.json({ error: 'Choose a valid business type for this category.' }, { status: 400 });
  if (body.ownership !== undefined && (typeof body.ownership !== 'string' || !config.ownershipOptions.includes(body.ownership))) return Response.json({ error: 'Choose a valid ownership type.' }, { status: 400 });
  if (typeof body.answers !== 'object' || body.answers === null || Array.isArray(body.answers)) return Response.json({ error: 'Enter the business details to continue.' }, { status: 400 });
  const answers = body.answers as Record<string, unknown>;
  const businessName = typeof answers.businessName === 'string' ? answers.businessName.trim() : '';
  const town = typeof answers.town === 'string' ? answers.town.trim() : '';
  const phoneInput = typeof answers.publicPhone === 'string' ? answers.publicPhone.trim() : '';
  const phone = phoneInput ? normalizeKenyanPhone(phoneInput) : null;
  const whatsappInput = typeof answers.whatsapp === 'string' ? answers.whatsapp.trim() : '';
  const whatsapp = whatsappInput ? normalizeKenyanPhone(whatsappInput) : null;
  const contactEmail = typeof answers.email === 'string' ? answers.email.trim().toLowerCase() : '';
  const submit = body.submit === true;
  if (submit && (businessName.length < 2 || businessName.length > 120 || !town || !phone || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(contactEmail))) return Response.json({ error: 'Add a business name, a valid Kenyan contact number, a valid email and town.' }, { status: 400 });
  if (businessName.length > 120 || (phoneInput && !phone) || (whatsappInput && !whatsapp) || (contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(contactEmail))) return Response.json({ error: 'Check the business name, phone number and email.' }, { status: 400 });
  if (submit && config.subTypes.length && typeof body.subType !== 'string') return Response.json({ error: 'Choose a business type to submit this application.' }, { status: 400 });
  if (submit && config.ownershipOptions.length && typeof body.ownership !== 'string') return Response.json({ error: 'Choose an ownership type to submit this application.' }, { status: 400 });
  const requiredDocs = config.requiredDocuments;
  const refs = Array.isArray(body.documentRefs) && body.documentRefs.length <= 20 && body.documentRefs.every((value) => typeof value === 'string' && value.length < 256 && value.startsWith('cloudinary:')) ? body.documentRefs as string[] : [];
  try {
    const existing = typeof body.id === 'string' ? await database.businessApplication.findFirst({ where: { id: body.id, ownerAccountId: actor.id }, select: { id: true, status: true } }) : null;
    if (body.id && !existing) return Response.json({ error: 'Application not found.' }, { status: 404 });
    if (existing && !['draft', 'more_information'].includes(existing.status)) return Response.json({ error: 'Submitted applications can no longer be edited.' }, { status: 409 });
    const applicationId = existing?.id ?? randomUUID();
    const publicIds = refs.map((reference) => reference.slice('cloudinary:'.length));
    const documents = publicIds.length ? await database.businessVerificationDocument.findMany({ where: { publicId: { in: publicIds }, ownerAccountId: actor.id, OR: [{ applicationId: null }, { applicationId }] } }) : [];
    if (documents.length !== publicIds.length) return Response.json({ error: 'One or more uploaded documents could not be verified for this account.' }, { status: 400 });
    if (submit && requiredDocs.length > 0 && documents.length < requiredDocs.length) return Response.json({ error: 'Upload each required verification document before submitting this application.', code: 'DOCUMENTS_REQUIRED' }, { status: 400 });
    const status = submit ? (config.requiresApproval ? 'pending_review' : 'approved') : 'draft';
    const safeAnswers = Object.fromEntries(Object.entries(answers).filter(([key, value]) => ['businessName', 'uniqueTag', 'publicPhone', 'whatsapp', 'email', 'county', 'town', 'address', 'description', 'tagline', 'mission', 'vision', ...config.extraRegistrationFields].includes(key) && typeof value === 'string').map(([key, value]) => [key, key === 'publicPhone' && phone ? phone : key === 'whatsapp' && whatsapp ? whatsapp : (value as string).trim().slice(0, 1200)]));
    const application = existing ? await database.businessApplication.update({ where: { id: existing.id }, data: { category: body.category, subType: typeof body.subType === 'string' ? body.subType : null, ownership: typeof body.ownership === 'string' ? body.ownership : null, answers: safeAnswers, documentRefs: refs, status } }) : await database.businessApplication.create({ data: { id: applicationId, ownerAccountId: actor.id, category: body.category, subType: typeof body.subType === 'string' ? body.subType : null, ownership: typeof body.ownership === 'string' ? body.ownership : null, answers: safeAnswers, documentRefs: refs, status } });
    if (documents.length) await database.businessVerificationDocument.updateMany({ where: { id: { in: documents.map(({ id }) => id) }, ownerAccountId: actor.id }, data: { applicationId: application.id } });
    if (submit && !config.requiresApproval) await database.directoryEntityRecord.upsert({
      where: { id: application.id },
      create: {
        id: application.id, ownerAccountId: actor.id, name: businessName, description: typeof safeAnswers.description === 'string' ? safeAnswers.description : null,
        category: body.category, location: town, countryName: 'Kenya', countryCode: 'KE', region: typeof safeAnswers.county === 'string' ? safeAnswers.county : null,
        rating: 0, specialties: [typeof body.subType === 'string' ? body.subType : body.category], attributes: safeAnswers,
        availability: 'available', verification: 'unverified', isPublished: true, isDemo: false,
      },
      update: { name: businessName, description: typeof safeAnswers.description === 'string' ? safeAnswers.description : null, location: town, region: typeof safeAnswers.county === 'string' ? safeAnswers.county : null, attributes: safeAnswers, isPublished: true, verification: 'unverified' },
    });
    return Response.json({ application }, { status: 201 });
  } catch { return Response.json({ error: 'Your application could not be saved.' }, { status: 503 }); }
}
