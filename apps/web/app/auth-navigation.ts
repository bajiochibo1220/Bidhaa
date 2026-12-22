export function safeNextPath(requested: string | null, origin: string, fallback = '/'): string {
  if (!requested) return fallback;
  try {
    const destination = new URL(requested, origin);
    return destination.origin === origin
      ? `${destination.pathname}${destination.search}${destination.hash}`
      : fallback;
  } catch {
    return fallback;
  }
}
