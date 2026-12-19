import { randomUUID } from 'node:crypto';
import { createDatabaseClient } from '@bidhaalink/database';
import { normalizeKenyanPhone } from '../../../auth/_runtime';

const permissions = ['profile:read', 'profile:manage', 'appointments:read', 'appointments:manage'] as const;

async function requireOwner(request: Request, facilityId: string) {
  const accountId = request.headers.get('x-bidhaalink-user-id')?.trim();
  if (!accountId || !facilityId) return null;
  const database = createDatabaseClient();
  const facility = await database.healthFacility.findUnique({ where: { id: facilityId }, select: { ownerAccountId: true } });
  return facility?.ownerAccountId === accountId ? { database, accountId } : null;
}

export async function GET(request: Request): Promise<Response> {
  const facilityId = new URL(request.url).searchParams.get('facilityId')?.trim() ?? '';
  try {
    const owner = await requireOwner(request, facilityId);
    if (!owner) return Response.json({ error: 'Only the facility owner can manage staff.' }, { status: 403 });
    const staff = await owner.database.healthStaffMembership.findMany({ where: { facilityId, status: 'active' }, orderBy: { createdAt: 'asc' }, select: { id: true, role: true, permissions: true, createdAt: true, account: { select: { fullName: true, phoneE164: true } } } });
    return Response.json({ staff: staff.map(({ account, permissions: data, ...item }) => ({ ...item, fullName: account.fullName, phoneE164: account.phoneE164, permissions: Array.isArray(data) ? data.filter((value): value is string => typeof value === 'string') : [] })) }, { headers: { 'cache-control': 'private, no-store' } });
  } catch { return Response.json({ error: 'Staff could not be loaded.' }, { status: 503 }); }
}

export async function POST(request: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try { const value: unknown = await request.json(); if (typeof value !== 'object' || value === null || Array.isArray(value)) throw new TypeError(); body = value as Record<string, unknown>; }
  catch { return Response.json({ error: 'Enter valid staff details.' }, { status: 400 }); }
  const facilityId = typeof body.facilityId === 'string' ? body.facilityId.trim() : '';
  const phone = normalizeKenyanPhone(body.phone);
  const role = body.role === 'business_manager' ? 'business_manager' : body.role === 'business_staff' ? 'business_staff' : null;
  const selected = Array.isArray(body.permissions) ? body.permissions.filter((value): value is string => typeof value === 'string' && permissions.includes(value as typeof permissions[number])) : [];
  if (!facilityId || !phone || !role) return Response.json({ error: 'Enter a valid Kenyan phone number and choose a staff role.' }, { status: 400 });
  try {
    const owner = await requireOwner(request, facilityId);
    if (!owner) return Response.json({ error: 'Only the facility owner can manage staff.' }, { status: 403 });
    const account = await owner.database.platformAccount.findFirst({ where: { phoneE164: phone, status: 'active' }, select: { id: true } });
    if (!account) return Response.json({ error: 'This phone number is not linked to an active BidhaaLink account. Ask the person to create an account first.' }, { status: 404 });
    if (account.id === owner.accountId) return Response.json({ error: 'The facility owner already has full access.' }, { status: 409 });
    const membership = await owner.database.healthStaffMembership.upsert({ where: { facilityId_accountId: { facilityId, accountId: account.id } }, create: { id: randomUUID(), facilityId, accountId: account.id, role, permissions: selected, invitedBy: owner.accountId, status: 'active' }, update: { role, permissions: selected, status: 'active', invitedBy: owner.accountId } });
    await owner.database.auditLog.create({ data: { id: randomUUID(), actorId: owner.accountId, actorType: 'owner', action: 'health.staff.access.updated', entityType: 'HealthStaffMembership', entityId: membership.id, category: 'health', changes: { role, permissions: selected }, metadata: {} } });
    return Response.json({ staffId: membership.id, role, permissions: selected }, { status: 201 });
  } catch { return Response.json({ error: 'Staff access could not be updated.' }, { status: 503 }); }
}

export async function DELETE(request: Request): Promise<Response> {
  const params = new URL(request.url).searchParams;
  const facilityId = params.get('facilityId')?.trim() ?? '';
  const id = params.get('id')?.trim() ?? '';
  try {
    const owner = await requireOwner(request, facilityId);
    if (!owner) return Response.json({ error: 'Only the facility owner can manage staff.' }, { status: 403 });
    const changed = await owner.database.healthStaffMembership.updateMany({ where: { id, facilityId, status: 'active' }, data: { status: 'revoked' } });
    if (changed.count !== 1) return Response.json({ error: 'Staff membership could not be found.' }, { status: 404 });
    await owner.database.auditLog.create({ data: { id: randomUUID(), actorId: owner.accountId, actorType: 'owner', action: 'health.staff.access.revoked', entityType: 'HealthStaffMembership', entityId: id, category: 'health', changes: { status: 'revoked' }, metadata: {} } });
    return Response.json({ revoked: true });
  } catch { return Response.json({ error: 'Staff access could not be revoked.' }, { status: 503 }); }
}
