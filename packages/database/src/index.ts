import { PrismaClient } from '@prisma/client';

export function createDatabaseClient(): PrismaClient {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is required to create the database client');
  }

  return new PrismaClient();
}
