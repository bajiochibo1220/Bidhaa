import { authJson, authRuntimeStatus } from '../_runtime';

export const dynamic = 'force-dynamic';

export async function GET(): Promise<Response> {
  const status = authRuntimeStatus();
  return authJson({
    database: status.databaseConfigured ? 'configured' : 'missing',
    authSecret: status.authSecretConfigured ? 'configured' : 'missing',
    noSmsTestSignup: status.noSmsTestEnabled ? 'enabled' : 'disabled',
    previewEnvironment: status.previewEnvironment,
  }, status.databaseConfigured && status.authSecretConfigured ? 200 : 503, {
    'cache-control': 'no-store',
  });
}
