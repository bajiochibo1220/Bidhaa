import { defineConfig, env } from 'prisma/config';

const databaseUrl =
  process.env.DATABASE_URL ??
  (process.env.VERCEL
    ? 'postgresql://placeholder:placeholder@127.0.0.1:5432/placeholder?schema=public'
    : env('DATABASE_URL'));

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: databaseUrl,
  },
});
