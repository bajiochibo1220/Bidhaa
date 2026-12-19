import { randomUUID } from 'node:crypto';
import { decryptHealthPersonalData, getHealthAppointmentExpiry } from '../../../../../../../domains/health/src/sensitive-data/index.ts';
import { healthFacilityAccess } from '../_access';

export async function GET(request: Request): Promise<Response> {
  const facilityId = new URL(request.url).searchParams.get('facilityId')?.trim() ?? '';
  if (!facilityId) return Response.json({ error: 'Choose a facility.' }, { status: 400 });
  try {
    const access = await healthFacilityAccess(request, facilityId, 'appointments:read');
    if (!access) return Response.json({ error: 'You do not have permission to view these appointment requests.' }, { status: 403 });
    const requests = await access.database.healthAppointmentRequest.findMany({ where: { facilityId }, orderBy: [{ preferredAt: 'asc' }, { createdAt: 'desc' }], take: 100 });
    await access.database.auditLog.create({ data: { id: randomUUID(), actorId: access.accountId, actorType: access.role, action: 'health.appointment.personal_data.viewed', entityType: 'HealthFacility', entityId: facilityId, category: 'health', changes: {}, metadata: { count: requests.length } } });
    const items = requests.map((item) => ({ id: item.id, requestType: item.requestType, referralSource: item.referralSource, name: item.personalDataDeletedAt ? null : decryptHealthPersonalData(item.requesterNameEnc), phone: item.personalDataDeletedAt ? null : decryptHealthPersonalData(item.requesterPhoneEnc), reason: item.personalDataDeletedAt || !item.shortReasonEnc ? null : decryptHealthPersonalData(item.shortReasonEnc), department: item.department, preferredAt: item.preferredAt.toISOString(), status: item.status, requestedAt: item.requestedAt.toISOString(), personalDataDeletedAt: item.personalDataDeletedAt?.toISOString() ?? null }));
    return Response.json({ requests: items }, { headers: { 'cache-control': 'private, no-store' } });
  } catch { return Response.json({ error: 'Appointment requests could not be loaded.' }, { status: 503 }); }
}

export async function PATCH(request: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try { const value: unknown = await request.json(); if (typeof value !== 'object' || value === null || Array.isArray(value)) return Response.json({ error: 'Enter an appointment update.' }, { status: 400 }); body = value as Record<string, unknown>; }
  catch { return Response.json({ error: 'Enter a valid appointment update.' }, { status: 400 }); }
  const { id, facilityId, status } = body;
  if (typeof id !== 'string' || typeof facilityId !== 'string' || !['confirmed', 'rescheduled', 'declined', 'completed'].includes(String(status))) return Response.json({ error: 'Choose a valid appointment status.' }, { status: 400 });
  const nextStatus = String(status) as 'confirmed' | 'rescheduled' | 'declined' | 'completed';
  const preferredAt = typeof body.preferredAt === 'string' ? new Date(body.preferredAt) : undefined;
  if (nextStatus === 'rescheduled' && (!preferredAt || Number.isNaN(preferredAt.getTime()) || preferredAt <= new Date() || preferredAt.getTime() > Date.now() + 60 * 86_400_000)) return Response.json({ error: 'Choose a future date and time within the next 60 days.' }, { status: 400 });
  try {
    const access = await healthFacilityAccess(request, facilityId, 'appointments:manage');
    if (!access) return Response.json({ error: 'You do not have permission to update these appointment requests.' }, { status: 403 });
    const current = await access.database.healthAppointmentRequest.findFirst({ where: { id, facilityId }, select: { id: true, status: true } });
    const transitions: Record<string, readonly string[]> = { new: ['confirmed', 'rescheduled', 'declined'], confirmed: ['rescheduled', 'declined', 'completed'], rescheduled: ['confirmed', 'rescheduled', 'declined'], declined: [], completed: [] };
    if (!current || !transitions[current.status]?.includes(nextStatus)) return Response.json({ error: 'This request can no longer be updated in that way.' }, { status: 409 });
    const now = new Date();
    const completedAt = nextStatus === 'completed' ? now : undefined;
    const updated = await access.database.healthAppointmentRequest.update({ where: { id }, data: { status: nextStatus, ...(preferredAt ? { preferredAt } : {}), ...(nextStatus === 'confirmed' ? { confirmedAt: now } : {}), ...(completedAt ? { completedAt, personalDataExpiresAt: getHealthAppointmentExpiry(now) } : {}) }, select: { id: true, status: true, preferredAt: true } });
    await access.database.auditLog.create({ data: { id: randomUUID(), actorId: access.accountId, actorType: access.role, action: `health.appointment.${nextStatus}`, entityType: 'HealthAppointmentRequest', entityId: id, category: 'health', changes: { status: nextStatus, ...(preferredAt ? { preferredAt: preferredAt.toISOString() } : {}) }, metadata: {} } });
    return Response.json({ appointment: updated });
  } catch { return Response.json({ error: 'Appointment request could not be updated.' }, { status: 503 }); }
}
