import { createDatabaseClient } from '@bidhaalink/database';
import { hasBusinessPermission } from '../../../../../../../packages/shared-kernel/src/authorization/index.ts';

export async function GET(request: Request): Promise<Response> {
  const accountId = request.headers.get('x-bidhaalink-user-id')?.trim();
  if (!accountId) return Response.json({ error: 'Sign in to open the Health dashboard.' }, { status: 401 });
  if (!process.env.DATABASE_URL) return Response.json({ error: 'Health administration is not configured.' }, { status: 503 });
  try {
    const database = createDatabaseClient();
    const memberships = await database.healthStaffMembership.findMany({ where: { accountId, status: 'active' }, select: { facilityId: true, role: true, permissions: true } });
    const ids = memberships.map(({ facilityId }) => facilityId);
    const facilities = await database.healthFacility.findMany({ where: { OR: [{ ownerAccountId: accountId }, ...(ids.length ? [{ id: { in: ids } }] : [])], isDemo: false }, orderBy: { name: 'asc' }, select: { id: true, name: true, type: true, verified: true, status: true, ownerAccountId: true } });
    return Response.json({ facilities: facilities.map(({ ownerAccountId, ...facility }) => {
      const isOwner = ownerAccountId === accountId;
      const membership = memberships.find((item) => item.facilityId === facility.id);
      const permissions = Array.isArray(membership?.permissions) ? membership.permissions.filter((item): item is string => typeof item === 'string') : [];
      return { ...facility, isOwner, canViewAppointments: isOwner || hasBusinessPermission(membership?.role ?? '', 'appointments:read', permissions), canManageAppointments: isOwner || hasBusinessPermission(membership?.role ?? '', 'appointments:manage', permissions), canViewProfile: isOwner || hasBusinessPermission(membership?.role ?? '', 'profile:read', permissions), canManageProfile: isOwner || hasBusinessPermission(membership?.role ?? '', 'profile:manage', permissions) };
    }) }, { headers: { 'cache-control': 'private, no-store' } });
  } catch { return Response.json({ error: 'Health dashboard facilities could not be loaded.' }, { status: 503 }); }
}
