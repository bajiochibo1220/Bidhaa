import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { normalizeDatabaseConnectionString } from './connection-string.ts';

export function createDatabaseClient(): PrismaClient {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is required to create the database client');
  }

  const adapter = new PrismaPg(normalizeDatabaseConnectionString(process.env.DATABASE_URL));
  return new PrismaClient({ adapter });
}
