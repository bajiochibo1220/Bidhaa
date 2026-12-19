import { timingSafeEqual } from 'node:crypto';
import { createDatabaseClient } from '@bidhaalink/database';

export async function GET(request: Request): Promise<Response> {
  const secret = process.env.CRON_SECRET?.trim();
  const supplied = request.headers.get('authorization')?.replace(/^Bearer\s+/iu, '').trim() ?? '';
  if (!secret || secret.length < 32) return Response.json({ error: 'Retention job is not configured.' }, { status: 503, headers: { 'cache-control': 'no-store' } });
  const expectedBytes = Buffer.from(secret);
  const suppliedBytes = Buffer.from(supplied);
  if (expectedBytes.length !== suppliedBytes.length || !timingSafeEqual(expectedBytes, suppliedBytes)) return Response.json({ error: 'Not found.' }, { status: 404, headers: { 'cache-control': 'no-store' } });
  try {
    const now = new Date();
    const result = await createDatabaseClient().healthAppointmentRequest.updateMany({ where: { personalDataExpiresAt: { lte: now }, personalDataDeletedAt: null }, data: { requesterNameEnc: '', requesterPhoneEnc: '', requesterAccountId: null, shortReasonEnc: null, personalDataDeletedAt: now } });
    return Response.json({ removedPersonalDetails: result.count }, { headers: { 'cache-control': 'no-store' } });
  } catch { return Response.json({ error: 'Retention job could not be completed.' }, { status: 503, headers: { 'cache-control': 'no-store' } }); }
}
