export function isPreviewSignupWithoutSmsEnabled(
  environment: Readonly<Record<string, string | undefined>> = process.env,
): boolean {
  return environment.AUTH_PREVIEW_NO_SMS === 'true' && environment.VERCEL_ENV === 'preview';
}
