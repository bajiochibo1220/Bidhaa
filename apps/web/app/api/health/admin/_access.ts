import { createDatabaseClient } from '@bidhaalink/database';
import { hasBusinessPermission, type BusinessPermission } from '../../../../../../packages/shared-kernel/src/authorization/index.ts';

export async function healthFacilityAccess(request: Request, facilityId: string, permission: BusinessPermission) {
  const accountId = request.headers.get('x-bidhaalink-user-id')?.trim();
  if (!accountId || !facilityId) return null;
  const database = createDatabaseClient();
  const facility = await database.healthFacility.findUnique({ where: { id: facilityId }, select: { id: true, ownerAccountId: true } });
  if (!facility) return null;
  if (facility.ownerAccountId === accountId) return { database, accountId, role: 'owner' as const };
  const membership = await database.healthStaffMembership.findFirst({ where: { facilityId, accountId, status: 'active' }, select: { role: true, permissions: true } });
  const permissions = Array.isArray(membership?.permissions) ? membership.permissions.filter((item): item is string => typeof item === 'string') : [];
  if (!membership || !hasBusinessPermission(membership.role, permission, permissions)) return null;
  return { database, accountId, role: membership.role };
}
