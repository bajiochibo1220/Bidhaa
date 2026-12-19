import { randomUUID } from 'node:crypto';
import { createDatabaseClient } from '@bidhaalink/database';
import { encryptHealthPersonalData, getHealthAppointmentExpiry } from '../../../../../../domains/health/src/sensitive-data/index.ts';
import { consumeAuthAttempt } from '../../auth/_runtime';

function json(message: string, status: number): Response { return Response.json({ error: message }, { status }); }

export async function POST(request: Request): Promise<Response> {
  if (!process.env.DATABASE_URL) return json('Appointment requests are temporarily unavailable.', 503);
  let body: Record<string, unknown>;
  try { const value: unknown = await request.json(); if (typeof value !== 'object' || value === null || Array.isArray(value)) return json('Enter your appointment details.', 400); body = value as Record<string, unknown>; }
  catch { return json('Enter valid appointment details.', 400); }
  const facilityId = typeof body.facilityId === 'string' ? body.facilityId.trim() : '';
  const requestType = body.requestType === 'referral' ? 'referral' : body.requestType === undefined || body.requestType === 'appointment' ? 'appointment' : '';
  const referralSource = typeof body.referralSource === 'string' ? body.referralSource.trim() : '';
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const phoneRaw = typeof body.phone === 'string' ? body.phone.trim() : '';
  const phoneDigits = phoneRaw.replace(/[\s()-]/gu, '');
  const phone = phoneDigits.startsWith('0') ? `+254${phoneDigits.slice(1)}` : phoneDigits.startsWith('254') ? `+${phoneDigits}` : phoneDigits;
  const department = typeof body.department === 'string' ? body.department.trim() : '';
  const preferredAt = typeof body.preferredAt === 'string' ? new Date(body.preferredAt) : new Date(Number.NaN);
  const reason = typeof body.reason === 'string' ? body.reason.trim() : '';
  const consentVersion = requestType === 'referral' ? 'health-referral-ke-2026-01' : 'health-appointment-ke-2026-01';
  if (!facilityId || !requestType || name.length < 2 || name.length > 100 || !/^\+254[17]\d{8}$/u.test(phone) || !department || department.length > 120 || Number.isNaN(preferredAt.getTime()) || preferredAt <= new Date() || preferredAt.getTime() > Date.now() + 60 * 86_400_000 || reason.length > 180 || referralSource.length > 120 || body.consent !== true || body.consentVersion !== consentVersion) return json('Check your name, Kenyan phone, department, future preferred time and consent.', 400);
  try {
    const rate = await consumeAuthAttempt(request, `health-appointment:${facilityId}:${phone}`);
    if (!rate.allowed) return Response.json({ error: 'Too many requests. Please try again later.' }, { status: 429, headers: { 'retry-after': String(rate.retryAfterSeconds) } });
    const database = createDatabaseClient();
    const facility = await database.healthFacility.findFirst({ where: { id: facilityId, status: 'active', verified: true, isDemo: false }, select: { id: true, departments: { where: { status: 'active' }, select: { name: true } } } });
    if (!facility) return json('This verified facility is not available for appointment requests.', 404);
    if (!facility.departments.some((item) => item.name === department)) return json('Choose a department listed by this facility.', 400);
    const requesterAccountId = request.headers.get('x-bidhaalink-user-id')?.trim() || null;
    const id = randomUUID();
    const appointment = await database.$transaction(async (transaction) => {
      const created = await transaction.healthAppointmentRequest.create({ data: {
        id, facilityId, requestType, ...(referralSource ? { referralSource } : {}), requesterAccountId,
        requesterNameEnc: encryptHealthPersonalData(name), requesterPhoneEnc: encryptHealthPersonalData(phone),
        department, preferredAt, ...(reason ? { shortReasonEnc: encryptHealthPersonalData(reason) } : {}),
        consentVersion, personalDataExpiresAt: getHealthAppointmentExpiry(),
      }, select: { id: true, status: true, preferredAt: true, requestType: true } });
      await transaction.auditLog.create({ data: { id: randomUUID(), actorId: requesterAccountId ?? 'anonymous', actorType: requesterAccountId ? 'customer' : 'public', action: `health.${requestType}.request.created`, entityType: 'HealthAppointmentRequest', entityId: id, category: 'health', changes: { requestType, department }, metadata: { facilityId, consentVersion } } });
      return created;
    });
    return Response.json({ appointment, message: requestType === 'referral' ? 'Your referral request was sent. The facility will contact you.' : 'Your request was sent. The facility will contact you about availability.' }, { status: 201, headers: { 'cache-control': 'no-store' } });
  } catch {
    return json('Your request could not be sent. Please try again.', 503);
  }
}
