import { createHmac, timingSafeEqual } from 'node:crypto';

export interface RateLimitResult {
  readonly allowed: boolean;
  readonly remaining: number;
  readonly retryAfterMs: number;
}

export class FixedWindowRateLimiter {
  private readonly windows = new Map<string, { readonly startedAt: number; count: number }>();
  private readonly config: { readonly keyPrefix: string; readonly limit: number; readonly windowMs: number };

  constructor(config: { readonly keyPrefix: string; readonly limit: number; readonly windowMs: number }) {
    if (!config.keyPrefix.trim() || !Number.isSafeInteger(config.limit) || config.limit < 1 || !Number.isSafeInteger(config.windowMs) || config.windowMs < 1) {
      throw new TypeError('Rate-limit configuration is invalid');
    }
    this.config = config;
  }

  check(key: string, now = new Date()) {
    if (!key.trim()) throw new TypeError('Rate-limit key is required');
    const mapKey = `${this.config.keyPrefix}:${key}`;
    const nowMs = now.getTime();
    const current = this.windows.get(mapKey);
    if (!current || nowMs - current.startedAt >= this.config.windowMs) {
      this.windows.set(mapKey, { startedAt: nowMs, count: 1 });
      return Object.freeze({ allowed: true, remaining: this.config.limit - 1, retryAfterMs: 0 });
    }
    if (current.count >= this.config.limit) {
      return Object.freeze({ allowed: false, remaining: 0, retryAfterMs: current.startedAt + this.config.windowMs - nowMs });
    }
    current.count += 1;
    return Object.freeze({ allowed: true, remaining: this.config.limit - current.count, retryAfterMs: 0 });
  }
}

export function verifyWebhookSignature(payload: string, signature: string, secret: string): boolean {
  if (!payload.trim() || !signature.trim() || !secret.trim()) {
    throw new TypeError('Webhook payload, signature and secret are required');
  }
  const [prefix, suppliedHex] = signature.split('=', 2);
  if (prefix !== 'sha256' || !suppliedHex) return false;
  const expectedHex = createHmac('sha256', secret).update(payload, 'utf8').digest('hex');
  const supplied = Buffer.from(suppliedHex, 'hex');
  const expected = Buffer.from(expectedHex, 'hex');
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}
