import { SharedQuoteEngine, type QuoteItem } from '../../../../../packages/shared-kernel/src/quotes/index';

type RuntimeGlobal = typeof globalThis & {
  bidhaaLinkQuoteEngine?: SharedQuoteEngine;
};

const runtime = globalThis as RuntimeGlobal;
runtime.bidhaaLinkQuoteEngine ??= new SharedQuoteEngine();
export const quoteEngine = runtime.bidhaaLinkQuoteEngine;

export function authenticateQuoteRequest(request: Request): { readonly userId: string; readonly role: 'public' | 'admin' | 'provider' } | null {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  const role = request.headers.get('x-bidhaalink-role')?.trim();
  if (!userId || (role !== 'public' && role !== 'admin' && role !== 'provider')) return null;
  return Object.freeze({ userId, role });
}

export function quoteJson(value: unknown, status = 200): Response {
  return Response.json(value, { status });
}

export function validateQuoteItems(value: unknown): readonly QuoteItem[] {
  if (!Array.isArray(value) || value.length === 0) throw new TypeError('Quote requires at least one item');
  return Object.freeze(value.map((item) => {
    if (typeof item !== 'object' || item === null) throw new TypeError('Quote item is invalid');
    const candidate = item as Record<string, unknown>;
    if (typeof candidate.itemId !== 'string' || typeof candidate.label !== 'string') throw new TypeError('Quote item id and label are required');
    if (!Number.isInteger(candidate.quantity) || Number(candidate.quantity) < 1) throw new TypeError('Quote quantity must be a positive integer');
    if (!Number.isInteger(candidate.unitAmountMinor) || Number(candidate.unitAmountMinor) < 0) throw new TypeError('Quote amount must be valid');
    return Object.freeze({
      itemId: candidate.itemId,
      label: candidate.label,
      quantity: Number(candidate.quantity),
      unitAmountMinor: Number(candidate.unitAmountMinor),
      ...(typeof candidate.type === 'string' ? { type: candidate.type } : {}),
      ...(typeof candidate.name === 'string' ? { name: candidate.name } : {}),
      ...(typeof candidate.businessId === 'string' ? { businessId: candidate.businessId } : {}),
      ...(typeof candidate.businessName === 'string' ? { businessName: candidate.businessName } : {}),
      ...(typeof candidate.location === 'string' ? { location: candidate.location } : {}),
      ...(typeof candidate.category === 'string' ? { category: candidate.category } : {}),
    });
  }));
}
