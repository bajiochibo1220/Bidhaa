import { createDatabaseClient } from '../packages/database/src/index.ts';

if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required.');
const database = createDatabaseClient();
try {
  const result = await database.healthAppointmentRequest.updateMany({
    where: { personalDataExpiresAt: { lte: new Date() }, personalDataDeletedAt: null },
    data: { requesterNameEnc: '', requesterPhoneEnc: '', requesterAccountId: null, shortReasonEnc: null, personalDataDeletedAt: new Date() },
  });
  process.stdout.write(`Removed personal appointment details from ${result.count} expired request(s).\n`);
} finally { await database.$disconnect(); }
