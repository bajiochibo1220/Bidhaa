import { randomUUID } from 'node:crypto';
import { createDatabaseClient } from '../packages/database/src/index.ts';
import { encryptTotpSecret, hashPassword } from '../packages/security/src/index.ts';

const required = ['DATABASE_URL', 'AUTH_SECRET', 'SUPER_ADMIN_NAME', 'SUPER_ADMIN_EMAIL', 'SUPER_ADMIN_PHONE', 'SUPER_ADMIN_PASSWORD', 'SUPER_ADMIN_TOTP_SECRET'];
const missing = required.filter((key) => !process.env[key]?.trim());
if (missing.length) throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
if (process.env.AUTH_SECRET.trim().length < 32) throw new Error('AUTH_SECRET must contain at least 32 characters.');

const email = process.env.SUPER_ADMIN_EMAIL.trim().toLowerCase();
const phoneInput = process.env.SUPER_ADMIN_PHONE.trim();
const phone = phoneInput.startsWith('+254') ? phoneInput : phoneInput.startsWith('0') ? `+254${phoneInput.slice(1)}` : phoneInput.startsWith('254') ? `+${phoneInput}` : phoneInput;
if (!/^\+254[17]\d{8}$/u.test(phone)) throw new Error('SUPER_ADMIN_PHONE must be a valid Kenyan mobile number.');
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email)) throw new Error('SUPER_ADMIN_EMAIL must be valid.');

const database = createDatabaseClient();
try {
  const existing = await database.platformAccount.findFirst({ where: { OR: [{ email }, { phoneE164: phone }] }, select: { id: true } });
  if (existing) throw new Error('An account already uses this email or phone. Provision a dedicated administrator identity.');
  const now = new Date();
  const accountId = randomUUID();
  await database.platformAccount.create({
    data: {
      id: accountId, fullName: process.env.SUPER_ADMIN_NAME.trim(), username: `admin_${accountId.replaceAll('-', '').slice(0, 12)}`, email, phoneE164: phone,
      emailVerifiedAt: now, phoneVerifiedAt: now, roles: ['admin'], status: 'active',
      consentVersion: 'admin-provisioned', consentedAt: now,
      totpSecretEnc: encryptTotpSecret(process.env.SUPER_ADMIN_TOTP_SECRET.trim(), process.env.AUTH_SECRET),
      passwordCredential: { create: { passwordHash: await hashPassword(process.env.SUPER_ADMIN_PASSWORD) } },
    },
  });
  process.stdout.write(`Administrator account provisioned for ${email}. Configure an authenticator using the TOTP secret held in your approved secrets store.\n`);
} finally {
  await database.$disconnect();
}
