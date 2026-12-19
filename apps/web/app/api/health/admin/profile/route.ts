import { randomUUID } from 'node:crypto';
import { healthFacilityAccess } from '../_access';
import { normalizeEmail, normalizeKenyanPhone } from '../../../auth/_runtime';

export async function GET(request: Request): Promise<Response> {
  const facilityId = new URL(request.url).searchParams.get('facilityId')?.trim() ?? '';
  if (!facilityId) return Response.json({ error: 'Choose a facility.' }, { status: 400 });
  try {
    const access = await healthFacilityAccess(request, facilityId, 'profile:read');
    if (!access) return Response.json({ error: 'You do not have permission to view this facility profile.' }, { status: 403 });
    const profile = await access.database.healthFacility.findUnique({ where: { id: facilityId }, select: { id: true, name: true, about: true, mission: true, vision: true, locationId: true, contactPhone: true, contactEmail: true, contactWhatsApp: true, website: true, hours: true, insuranceAccepted: true, paymentMethods: true, referralPolicy: true, referralContact: true, referralRequirements: true, emergencyPhone: true, emergencyServices: true, open24Hours: true, ambulanceAvailable: true, facilityFeatures: true, verified: true } });
    if (!profile) return Response.json({ error: 'Facility not found.' }, { status: 404 });
    return Response.json({ profile }, { headers: { 'cache-control': 'private, no-store' } });
  } catch { return Response.json({ error: 'Facility profile could not be loaded.' }, { status: 503 }); }
}

export async function PATCH(request: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try { const value: unknown = await request.json(); if (typeof value !== 'object' || value === null || Array.isArray(value)) throw new TypeError(); body = value as Record<string, unknown>; }
  catch { return Response.json({ error: 'Enter valid profile details.' }, { status: 400 }); }
  const facilityId = typeof body.facilityId === 'string' ? body.facilityId.trim() : '';
  if (!facilityId) return Response.json({ error: 'Choose a facility.' }, { status: 400 });
  const text = (key: string, limit = 1200) => typeof body[key] === 'string' ? (body[key] as string).trim().slice(0, limit) : undefined;
  const list = (key: string) => typeof body[key] === 'string' ? (body[key] as string).split(',').map((item) => item.trim()).filter(Boolean).slice(0, 30) : undefined;
  const phone = (key: string) => { const value = text(key, 30); return value ? normalizeKenyanPhone(value) : value === '' ? '' : undefined; };
  const contactPhone = phone('contactPhone'); const contactWhatsApp = phone('contactWhatsApp'); const emergencyPhone = phone('emergencyPhone');
  const emailInput = text('contactEmail', 254); const email = emailInput ? normalizeEmail(emailInput) : emailInput === '' ? '' : undefined;
  const websiteInput = text('website', 500);
  let website: string | null | undefined;
  if (websiteInput === '') website = null;
  if (websiteInput) { try { const parsed = new URL(websiteInput); if (parsed.protocol !== 'https:') throw new Error(); website = parsed.toString(); } catch { return Response.json({ error: 'Website links must use HTTPS.' }, { status: 400 }); } }
  if ((text('contactPhone', 30) && !contactPhone) || (text('contactWhatsApp', 30) && !contactWhatsApp) || (text('emergencyPhone', 30) && !emergencyPhone) || (emailInput && !email)) return Response.json({ error: 'Check the Kenyan phone numbers and email address.' }, { status: 400 });
  if (typeof body.open24Hours !== 'boolean' || typeof body.ambulanceAvailable !== 'boolean') return Response.json({ error: 'Choose the emergency availability settings.' }, { status: 400 });
  const hoursText = text('hours', 1000);
  try {
    const access = await healthFacilityAccess(request, facilityId, 'profile:manage');
    if (!access) return Response.json({ error: 'You do not have permission to edit this facility profile.' }, { status: 403 });
    const changedKeys = Object.keys(body).filter((key) => key !== 'facilityId').sort();
    const profile = await access.database.healthFacility.update({ where: { id: facilityId }, data: {
      ...(text('about') !== undefined ? { about: text('about')! } : {}), ...(text('mission', 600) !== undefined ? { mission: text('mission', 600)! } : {}), ...(text('vision', 600) !== undefined ? { vision: text('vision', 600)! } : {}),
      ...(text('locationId', 180) !== undefined ? { locationId: text('locationId', 180)! } : {}), ...(contactPhone !== undefined ? { contactPhone } : {}), ...(contactWhatsApp !== undefined ? { contactWhatsApp } : {}), ...(email !== undefined ? { contactEmail: email } : {}), ...(websiteInput !== undefined ? { website: website! } : {}),
      ...(hoursText !== undefined ? { hours: hoursText ? { summary: hoursText } : {} } : {}), ...(list('insuranceAccepted') !== undefined ? { insuranceAccepted: list('insuranceAccepted')! } : {}), ...(list('paymentMethods') !== undefined ? { paymentMethods: list('paymentMethods')! } : {}),
      ...(text('referralPolicy') !== undefined ? { referralPolicy: text('referralPolicy')! } : {}), ...(text('referralContact', 200) !== undefined ? { referralContact: text('referralContact', 200)! } : {}), ...(list('referralRequirements') !== undefined ? { referralRequirements: list('referralRequirements')! } : {}),
      ...(emergencyPhone !== undefined ? { emergencyPhone } : {}), ...(list('emergencyServices') !== undefined ? { emergencyServices: list('emergencyServices')! } : {}), open24Hours: body.open24Hours, ambulanceAvailable: body.ambulanceAvailable,
      ...(list('facilityFeatures') !== undefined ? { facilityFeatures: list('facilityFeatures')! } : {}),
    }, select: { id: true, name: true, verified: true, updatedAt: true } });
    await access.database.auditLog.create({ data: { id: randomUUID(), actorId: access.accountId, actorType: access.role, action: 'health.profile.updated', entityType: 'HealthFacility', entityId: facilityId, category: 'health', changes: { fields: changedKeys }, metadata: {} } });
    return Response.json({ profile });
  } catch { return Response.json({ error: 'Facility profile could not be saved.' }, { status: 503 }); }
}
