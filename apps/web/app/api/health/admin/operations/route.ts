import { randomUUID } from 'node:crypto';
import { healthFacilityAccess } from '../_access';

const resources = ['camps', 'jobs', 'notices', 'partners', 'assets'] as const;
type Resource = typeof resources[number];
function text(body: Record<string, unknown>, key: string, max: number): string | null {
  const value = body[key];
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= max ? value.trim() : null;
}
function validResource(value: string | null): value is Resource { return value !== null && (resources as readonly string[]).includes(value); }

export async function GET(request: Request): Promise<Response> {
  const params = new URL(request.url).searchParams;
  const facilityId = params.get('facilityId')?.trim() ?? '';
  const resource = params.get('resource');
  if (!facilityId || !validResource(resource)) return Response.json({ error: 'Choose a valid Health operations module.' }, { status: 400 });
  try {
    const access = await healthFacilityAccess(request, facilityId, 'profile:read');
    if (!access) return Response.json({ error: 'You do not have permission to view this module.' }, { status: 403 });
    const items = resource === 'assets'
      ? await access.database.healthFacilityAsset.findMany({ where: { facilityId, status: 'active' }, orderBy: [{ maintenanceDue: 'asc' }, { name: 'asc' }], take: 200, select: { id: true, name: true, category: true, assetTag: true, condition: true, location: true, lastServicedAt: true, maintenanceDue: true } })
      : resource === 'partners'
      ? await access.database.healthHandoffLink.findMany({ where: { facilityId, category: 'referral_partner', active: true }, orderBy: [{ order: 'asc' }, { createdAt: 'asc' }], take: 100, select: { id: true, title: true, description: true, url: true, disclaimerRequired: true } })
      : resource === 'camps'
      ? await access.database.healthCamp.findMany({ where: { facilityId, status: 'upcoming' }, orderBy: { date: 'asc' }, take: 100, select: { id: true, name: true, description: true, date: true, locationId: true, servicesOffered: true, free: true, registrationRequired: true, registrationUrl: true } })
      : resource === 'jobs'
        ? await access.database.healthJob.findMany({ where: { facilityId, status: 'active' }, orderBy: { createdAt: 'desc' }, take: 100, select: { id: true, title: true, type: true, description: true, location: true, salaryRange: true, deadline: true, applyMethod: true, contactEmail: true } })
        : await access.database.healthWarning.findMany({ where: { facilityId, status: 'active' }, orderBy: { publishedAt: 'desc' }, take: 100, select: { id: true, type: true, severity: true, title: true, description: true, area: true, expiresAt: true } });
    return Response.json({ items });
  } catch { return Response.json({ error: 'Health operations records could not be loaded.' }, { status: 503 }); }
}

export async function POST(request: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try { const value: unknown = await request.json(); if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(); body = value as Record<string, unknown>; }
  catch { return Response.json({ error: 'Enter valid record details.' }, { status: 400 }); }
  const facilityId = typeof body.facilityId === 'string' ? body.facilityId.trim() : '';
  const resource = typeof body.resource === 'string' && validResource(body.resource) ? body.resource : null;
  if (!facilityId || !resource) return Response.json({ error: 'Choose a valid Health operations module.' }, { status: 400 });
  try {
    const access = await healthFacilityAccess(request, facilityId, 'profile:manage');
    if (!access) return Response.json({ error: 'You do not have permission to manage this module.' }, { status: 403 });
    const id = randomUUID();
    let item: unknown;
    if (resource === 'assets') {
      const name = text(body, 'name', 160); const category = text(body, 'category', 80); const assetTag = body.assetTag === '' || body.assetTag === undefined ? null : text(body, 'assetTag', 100);
      const condition = typeof body.condition === 'string' ? body.condition : 'operational';
      const lastServicedAt = typeof body.lastServicedAt === 'string' && body.lastServicedAt ? new Date(body.lastServicedAt) : null;
      const maintenanceDue = typeof body.maintenanceDue === 'string' && body.maintenanceDue ? new Date(body.maintenanceDue) : null;
      if (!name || !category || !['operational', 'needs_service', 'out_of_service'].includes(condition) || (body.assetTag && !assetTag) || (body.lastServicedAt && (!lastServicedAt || !Number.isFinite(lastServicedAt.getTime()))) || (body.maintenanceDue && (!maintenanceDue || !Number.isFinite(maintenanceDue.getTime())))) return Response.json({ error: 'Add an asset name and category, with a valid condition and optional maintenance dates.' }, { status: 400 });
      item = await access.database.healthFacilityAsset.create({ data: { id, facilityId, name, category, assetTag, condition, location: text(body, 'location', 160), lastServicedAt, maintenanceDue }, select: { id: true, name: true, category: true, assetTag: true, condition: true, location: true, lastServicedAt: true, maintenanceDue: true } });
    } else if (resource === 'partners') {
      const title = text(body, 'title', 160); const url = text(body, 'url', 500); const description = typeof body.description === 'string' ? body.description.trim().slice(0, 1000) : '';
      if (!title || !url || !/^https:\/\//i.test(url)) return Response.json({ error: 'Add a partner name and a secure https:// referral destination.' }, { status: 400 });
      item = await access.database.healthHandoffLink.create({ data: { id, facilityId, title, description: description || null, url, category: 'referral_partner', disclaimerRequired: true, openedInNewTab: true, active: true }, select: { id: true, title: true, description: true, url: true, disclaimerRequired: true } });
    } else if (resource === 'camps') {
      const name = text(body, 'name', 160); const description = text(body, 'description', 2000); const date = typeof body.date === 'string' ? new Date(body.date) : null;
      const registrationUrl = body.registrationUrl === '' || body.registrationUrl === undefined ? null : text(body, 'registrationUrl', 500);
      if (!name || !description || !date || !Number.isFinite(date.getTime()) || date.getTime() < Date.now() || (body.registrationUrl && !registrationUrl)) return Response.json({ error: 'Add a camp name, description and future date. Use a valid registration link when provided.' }, { status: 400 });
      if (registrationUrl && !/^https?:\/\//i.test(registrationUrl)) return Response.json({ error: 'Registration link must start with https:// or http://.' }, { status: 400 });
      item = await access.database.healthCamp.create({ data: { id, facilityId, name, description, date, locationId: text(body, 'locationId', 160), servicesOffered: typeof body.servicesOffered === 'string' ? body.servicesOffered.split(',').map((v) => v.trim()).filter(Boolean).slice(0, 20) : [], free: body.free !== false, registrationRequired: body.registrationRequired === true, registrationUrl, status: 'upcoming' }, select: { id: true, name: true, description: true, date: true, locationId: true, servicesOffered: true, free: true, registrationRequired: true, registrationUrl: true } });
    } else if (resource === 'jobs') {
      const title = text(body, 'title', 160); const type = text(body, 'type', 80); const description = text(body, 'description', 3000);
      const deadline = typeof body.deadline === 'string' && body.deadline ? new Date(body.deadline) : null;
      const contactEmail = body.contactEmail === '' || body.contactEmail === undefined ? null : text(body, 'contactEmail', 254);
      if (!title || !type || !description || (body.deadline && (!deadline || !Number.isFinite(deadline.getTime()))) || (body.contactEmail && (!contactEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)))) return Response.json({ error: 'Add a job title, type and description, with valid optional deadline and contact email.' }, { status: 400 });
      item = await access.database.healthJob.create({ data: { id, facilityId, title, type, description, location: text(body, 'location', 160), salaryRange: text(body, 'salaryRange', 120), deadline, applyMethod: text(body, 'applyMethod', 500), contactEmail, status: 'active' }, select: { id: true, title: true, type: true, description: true, location: true, salaryRange: true, deadline: true, applyMethod: true, contactEmail: true } });
    } else {
      const title = text(body, 'title', 160); const description = text(body, 'description', 2000); const type = text(body, 'type', 80); const severity = text(body, 'severity', 30);
      if (!title || !description || !type || !severity || !['information', 'moderate', 'urgent', 'critical'].includes(severity)) return Response.json({ error: 'Add a notice title, type, description and valid severity.' }, { status: 400 });
      const expiresAt = typeof body.expiresAt === 'string' && body.expiresAt ? new Date(body.expiresAt) : null;
      if (body.expiresAt && (!expiresAt || !Number.isFinite(expiresAt.getTime()))) return Response.json({ error: 'Enter a valid notice expiry date.' }, { status: 400 });
      item = await access.database.healthWarning.create({ data: { id, facilityId, title, description, type, severity, area: text(body, 'area', 160), expiresAt, status: 'active' }, select: { id: true, title: true, description: true, type: true, severity: true, area: true, expiresAt: true } });
    }
    await access.database.auditLog.create({ data: { id: randomUUID(), actorId: access.accountId, actorType: access.role, action: `health.${resource}.created`, entityType: `Health${resource}`, entityId: id, category: 'health', changes: { created: true }, metadata: {} } });
    return Response.json({ item }, { status: 201 });
  } catch { return Response.json({ error: 'Health operations record could not be saved.' }, { status: 503 }); }
}

export async function DELETE(request: Request): Promise<Response> {
  const params = new URL(request.url).searchParams;
  const facilityId = params.get('facilityId')?.trim() ?? ''; const resource = params.get('resource'); const id = params.get('id')?.trim() ?? '';
  if (!facilityId || !validResource(resource) || !id) return Response.json({ error: 'Choose a valid Health operations record.' }, { status: 400 });
  try {
    const access = await healthFacilityAccess(request, facilityId, 'profile:manage');
    if (!access) return Response.json({ error: 'You do not have permission to manage this module.' }, { status: 403 });
    const where = { id, facilityId };
    const result = resource === 'assets' ? await access.database.healthFacilityAsset.updateMany({ where, data: { status: 'disposed' } }) : resource === 'partners' ? await access.database.healthHandoffLink.updateMany({ where, data: { active: false } }) : resource === 'camps' ? await access.database.healthCamp.updateMany({ where, data: { status: 'cancelled' } }) : resource === 'jobs' ? await access.database.healthJob.updateMany({ where, data: { status: 'closed' } }) : await access.database.healthWarning.updateMany({ where, data: { status: 'inactive' } });
    if (!result.count) return Response.json({ error: 'This record could not be found.' }, { status: 404 });
    await access.database.auditLog.create({ data: { id: randomUUID(), actorId: access.accountId, actorType: access.role, action: `health.${resource}.archived`, entityType: `Health${resource}`, entityId: id, category: 'health', changes: { archived: true }, metadata: {} } });
    return Response.json({ archived: true });
  } catch { return Response.json({ error: 'Health operations record could not be archived.' }, { status: 503 }); }
}
