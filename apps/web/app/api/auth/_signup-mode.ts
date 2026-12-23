export function isTestNoSmsSignupEnabled(
  environment: Readonly<Record<string, string | undefined>> = process.env,
): boolean {
  if (environment.AUTH_PREVIEW_NO_SMS !== 'true') return false;
  return environment.VERCEL_ENV === 'preview'
    || environment.VERCEL_ENV === 'production'
    || (environment.NODE_ENV === 'development' && !environment.VERCEL_ENV);
}

export function canActivatePendingAccountForTest(
  accountStatus: string | undefined,
  environment: Readonly<Record<string, string | undefined>> = process.env,
): boolean {
  return accountStatus === 'pending_verification' && isTestNoSmsSignupEnabled(environment);
}
