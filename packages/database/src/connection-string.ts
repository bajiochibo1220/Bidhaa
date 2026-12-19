const LEGACY_SSL_MODES = new Set(['prefer', 'require', 'verify-ca']);

/**
 * pg-connection-string currently treats these legacy modes as verify-full and
 * warns that their meaning will change in a future major version. Normalize
 * them explicitly so runtime and Prisma CLI connections retain today's
 * certificate-verifying behavior without relying on deprecated aliases.
 */
export function normalizeDatabaseConnectionString(connectionString: string): string {
  try {
    const url = new URL(connectionString);
    if (url.protocol !== 'postgres:' && url.protocol !== 'postgresql:') return connectionString;
    const sslMode = url.searchParams.get('sslmode')?.toLowerCase();
    if (!sslMode || !LEGACY_SSL_MODES.has(sslMode)) return connectionString;
    url.searchParams.set('sslmode', 'verify-full');
    return url.toString();
  } catch {
    return connectionString;
  }
}
