import { randomUUID } from 'node:crypto';
import { healthFacilityAccess } from '../_access';

type CatalogType = 'departments' | 'providers' | 'services';
const validTypes: readonly CatalogType[] = ['departments', 'providers', 'services'];

function readText(body: Record<string, unknown>, field: string, max = 500): string | undefined {
  if (body[field] === undefined) return undefined;
  if (typeof body[field] !== 'string' || (body[field] as string).trim().length > max) return undefined;
  return (body[field] as string).trim();
}

export async function GET(request: Request): Promise<Response> {
  const params = new URL(request.url).searchParams;
  const facilityId = params.get('facilityId')?.trim() ?? '';
  const resource = params.get('resource') as CatalogType | null;
  if (!facilityId || !resource || !validTypes.includes(resource)) return Response.json({ error: 'Choose a valid Health module.' }, { status: 400 });
  try {
    const access = await healthFacilityAccess(request, facilityId, 'profile:read');
    if (!access) return Response.json({ error: 'You do not have permission to view this Health module.' }, { status: 403 });
    if (resource === 'departments') {
      const items = await access.database.healthDepartment.findMany({ where: { facilityId, status: 'active' }, orderBy: [{ name: 'asc' }, { createdAt: 'asc' }], take: 100, select: { id: true, name: true, type: true, description: true, location: true } });
      return Response.json({ items });
    }
    if (resource === 'providers') {
      const items = await access.database.healthProvider.findMany({ where: { facilityId, status: 'active' }, orderBy: { name: 'asc' }, take: 100, select: { id: true, name: true, title: true, specialty: true, qualifications: true, languages: true, priceRange: true, photoUrl: true } });
      return Response.json({ items });
    }
    const items = await access.database.healthService.findMany({ where: { facilityId, status: 'active' }, orderBy: { name: 'asc' }, take: 100, select: { id: true, name: true, description: true, duration: true, price: true, currency: true } });
    return Response.json({ items });
  } catch { return Response.json({ error: 'Health module could not be loaded.' }, { status: 503 }); }
}

export async function POST(request: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try { const value: unknown = await request.json(); if (typeof value !== 'object' || value === null || Array.isArray(value)) throw new TypeError(); body = value as Record<string, unknown>; }
  catch { return Response.json({ error: 'Enter valid module details.' }, { status: 400 }); }
  const facilityId = typeof body.facilityId === 'string' ? body.facilityId.trim() : '';
  const resource = body.resource as CatalogType;
  if (!facilityId || !validTypes.includes(resource)) return Response.json({ error: 'Choose a valid Health module.' }, { status: 400 });
  const name = readText(body, 'name', 160);
  if (!name) return Response.json({ error: 'Enter a name.' }, { status: 400 });
  try {
    const access = await healthFacilityAccess(request, facilityId, 'profile:manage');
    if (!access) return Response.json({ error: 'You do not have permission to change this Health module.' }, { status: 403 });
    const id = randomUUID();
    let item: unknown;
    if (resource === 'departments') item = await access.database.healthDepartment.create({ data: { id, facilityId, name, type: readText(body, 'type', 80) || 'General', description: readText(body, 'description', 1200) || null, location: readText(body, 'location', 160) || null }, select: { id: true, name: true, type: true, description: true, location: true } });
    else if (resource === 'providers') {
      const title = readText(body, 'title', 120); const specialty = readText(body, 'specialty', 120);
      if (!title || !specialty) return Response.json({ error: 'Add the professional title and specialty.' }, { status: 400 });
      const languages = readText(body, 'languages', 200)?.split(',').map((value) => value.trim()).filter(Boolean).slice(0, 12) ?? [];
      item = await access.database.healthProvider.create({ data: { id, facilityId, name, title, specialty, languages, qualifications: readText(body, 'qualifications', 300) || null, priceRange: readText(body, 'priceRange', 120) || null }, select: { id: true, name: true, title: true, specialty: true, qualifications: true, languages: true, priceRange: true, photoUrl: true } });
    } else {
      const priceInput = body.price === '' || body.price === undefined || body.price === null ? null : Number(body.price);
      if (priceInput !== null && (!Number.isSafeInteger(priceInput) || priceInput < 0 || priceInput > 10_000_000)) return Response.json({ error: 'Enter a valid service price in Kenyan shillings.' }, { status: 400 });
      const duration = body.duration === '' || body.duration === undefined ? null : Number(body.duration);
      if (duration !== null && (!Number.isSafeInteger(duration) || duration < 1 || duration > 1440)) return Response.json({ error: 'Enter a service duration in minutes.' }, { status: 400 });
      item = await access.database.healthService.create({ data: { id, facilityId, name, description: readText(body, 'description', 1200) || null, price: priceInput, duration }, select: { id: true, name: true, description: true, duration: true, price: true, currency: true } });
    }
    await access.database.auditLog.create({ data: { id: randomUUID(), actorId: access.accountId, actorType: access.role, action: `health.${resource}.created`, entityType: `Health${resource}`, entityId: id, category: 'health', changes: { fields: Object.keys(body).filter((key) => key !== 'facilityId') }, metadata: {} } });
    return Response.json({ item }, { status: 201 });
  } catch { return Response.json({ error: 'Health module item could not be saved.' }, { status: 503 }); }
}

export async function DELETE(request: Request): Promise<Response> {
  const params = new URL(request.url).searchParams;
  const facilityId = params.get('facilityId')?.trim() ?? '';
  const resource = params.get('resource') as CatalogType | null;
  const id = params.get('id')?.trim() ?? '';
  if (!facilityId || !resource || !validTypes.includes(resource) || !id) return Response.json({ error: 'Choose a valid Health module item.' }, { status: 400 });
  try {
    const access = await healthFacilityAccess(request, facilityId, 'profile:manage');
    if (!access) return Response.json({ error: 'You do not have permission to change this Health module.' }, { status: 403 });
    const where = { id, facilityId };
    const result = resource === 'departments' ? await access.database.healthDepartment.updateMany({ where, data: { status: 'inactive' } }) : resource === 'providers' ? await access.database.healthProvider.updateMany({ where, data: { status: 'inactive' } }) : await access.database.healthService.updateMany({ where, data: { status: 'inactive' } });
    if (result.count !== 1) return Response.json({ error: 'This item could not be found.' }, { status: 404 });
    await access.database.auditLog.create({ data: { id: randomUUID(), actorId: access.accountId, actorType: access.role, action: `health.${resource}.archived`, entityType: `Health${resource}`, entityId: id, category: 'health', changes: { status: 'inactive' }, metadata: {} } });
    return Response.json({ archived: true });
  } catch { return Response.json({ error: 'Health module item could not be removed.' }, { status: 503 }); }
}
