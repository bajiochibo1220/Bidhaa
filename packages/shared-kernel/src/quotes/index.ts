export const QUOTE_ENGINE_PURPOSE = 'Bundle all requirements and service fee into one quote, one payment, and one confirmation' as const;

export function getQuoteEngineContract() {
  return Object.freeze({ goIn: '/kernel/quote-engine', purpose: QUOTE_ENGINE_PURPOSE, runtime: 'present-in-memory', livePaymentRuntime: 'absent-source-only' });
}

export interface QuoteItem {
  readonly itemId: string;
  readonly label: string;
  readonly quantity: number;
  readonly unitAmountMinor: number;
  readonly type?: string;
  readonly name?: string;
  readonly businessId?: string;
  readonly businessName?: string;
  readonly location?: string;
  readonly price?: number;
  readonly subtotal?: number;
  readonly category?: string;
}

export interface QuoteShare {
  readonly shareId: string;
  readonly sharedWith?: string;
  readonly accessToken?: string;
  readonly expiresAt?: string;
  readonly href: string;
  readonly createdAt: string;
}

export interface SharedQuote {
  readonly quoteId: string;
  readonly userId: string;
  readonly sourceType: string;
  readonly sourceId: string;
  readonly currency: string;
  readonly items: readonly QuoteItem[];
  readonly serviceFeeMinor: number;
  readonly subtotalMinor: number;
  readonly transportEstimateMinor: number;
  readonly insuranceCoverageMinor: number;
  readonly taxMinor: number;
  readonly totalMinor: number;
  readonly subtotals?: Readonly<{ readonly byCategory: Readonly<Record<string, number>>; readonly byRequirement: Readonly<Record<string, number>> }>;
  readonly validUntil?: string;
  readonly paymentOptions: readonly string[];
  readonly shares: readonly QuoteShare[];
  readonly status: 'draft' | 'finalized' | 'paid' | 'expired' | 'cancelled' | 'blocked';
}

export const QUOTE_API_ROUTE_CONTRACTS = Object.freeze([
  { method: 'POST', path: '/api/quote/build', runtime: 'present-in-memory' },
  { method: 'GET', path: '/api/quote/:id', runtime: 'present-in-memory' },
  { method: 'PATCH', path: '/api/quote/:id', runtime: 'present-in-memory' },
  { method: 'POST', path: '/api/quote/:id/checkout', runtime: 'present-in-memory' },
  { method: 'POST', path: '/api/quote/:id/share', runtime: 'present-in-memory' },
  { method: 'GET', path: '/api/quote/:id/pdf', runtime: 'present-in-memory' },
]);

export function createPrompt065QuoteBreakdown() {
  const requirements = Object.freeze([
    Object.freeze({ name: 'Laptop', businessName: 'TechHub Ltd', priceKes: 45000 }),
    Object.freeze({ name: 'Flash', businessName: 'CompuWorld', priceKes: 1200 }),
    Object.freeze({ name: 'Calc', businessName: 'Stationery', priceKes: 2500 }),
    Object.freeze({ name: 'Lab coat', businessName: 'MedCloth', priceKes: 3500 }),
    Object.freeze({ name: 'Textbook', businessName: 'BookStore', priceKes: 6500 }),
  ]);
  const requirementSubtotalKes = requirements.reduce((total, item) => total + item.priceKes, 0);
  const breakdown = Object.freeze({
    tuitionKes: 120000,
    requirements,
    requirementSubtotalKes,
    hostelKes: 35000,
    insuranceKes: 8000,
    transportKes: 12000,
    scholarshipKes: -100000,
    helbKes: -50000,
    totalKes: 83700,
    source: 'local-prompt-fixture',
  });
  if (120000 + requirementSubtotalKes + 35000 + 8000 + 12000 - 100000 - 50000 !== breakdown.totalKes) throw new Error('Prompt 065 quote breakdown invariant failed');
  return breakdown;
}

export function getQuoteDemoKpis() {
  return Object.freeze({ quoteBuild: '<=2s target', accuracy: '100% fixture target', checkoutCompletion: '>=70% target', crossCategoryItems: '>=50% target', measurements: 'live telemetry unresolved' });
}

export const QUOTE_EVENTS = Object.freeze(['quote.built', 'quote.finalized', 'quote.paid', 'quote.shared', 'quote.expired'] as const);

export function useQuoteContract(id: string) { return Object.freeze({ hookName: 'useQuote', id, status: 'present-in-memory' }); }
export function useBuildQuoteContract() { return Object.freeze({ hookName: 'useBuildQuote', status: 'present-in-memory' }); }
export function useCheckoutQuoteContract() { return Object.freeze({ hookName: 'useCheckoutQuote', status: 'present-in-memory' }); }

export class SharedQuoteEngine {
  private readonly quotes = new Map<string, SharedQuote>();

  createQuote(input: Omit<SharedQuote, 'subtotalMinor' | 'totalMinor' | 'shares' | 'status'> & { transportEstimateMinor?: number; insuranceCoverageMinor?: number; taxMinor?: number; paymentOptions?: readonly string[] }): SharedQuote {
    if (!input.quoteId.trim() || !input.userId.trim() || !input.sourceType.trim() || !input.sourceId.trim() || !input.currency.trim()) throw new TypeError('Quote identity fields are required');
    if (!input.items.length) throw new TypeError('Quote requires at least one item');
    if (input.serviceFeeMinor < 0 || input.items.some((item) => item.quantity < 1 || item.unitAmountMinor < 0)) throw new TypeError('Quote amounts must be valid');
    const transportEstimateMinor = input.transportEstimateMinor ?? 0;
    const insuranceCoverageMinor = input.insuranceCoverageMinor ?? 0;
    const taxMinor = input.taxMinor ?? 0;
    if ([transportEstimateMinor, insuranceCoverageMinor, taxMinor].some((amount) => amount < 0)) throw new TypeError('Quote supplementary amounts must not be negative');
    const subtotalMinor = input.items.reduce((total, item) => total + item.quantity * item.unitAmountMinor, input.serviceFeeMinor);
    const totalMinor = subtotalMinor + transportEstimateMinor - insuranceCoverageMinor + taxMinor;
    if (totalMinor < 0) throw new TypeError('Quote total must not be negative');
    const quote = Object.freeze({
      ...input,
      transportEstimateMinor,
      insuranceCoverageMinor,
      taxMinor,
      paymentOptions: Object.freeze([...(input.paymentOptions ?? [])]),
      shares: Object.freeze([]),
      items: Object.freeze(input.items.map((item) => Object.freeze({ ...item }))),
      subtotalMinor,
      totalMinor,
      status: 'draft' as const,
    });
    this.quotes.set(quote.quoteId, quote);
    return quote;
  }

  adjustQuantity(quoteId: string, userId: string, itemId: string, quantity: number): SharedQuote {
    const quote = this.getQuote(quoteId, userId);
    if (!quote) throw new TypeError('Quote is missing or unauthorized');
    if (!Number.isInteger(quantity) || quantity < 1) throw new TypeError('Quote quantity must be a positive integer');
    const items = quote.items.map((item) => item.itemId === itemId ? Object.freeze({ ...item, quantity }) : item);
    if (!items.some((item) => item.itemId === itemId)) throw new TypeError('Quote item is missing');
    return this.replaceDraftTotals(quote, items);
  }

  addItem(quoteId: string, userId: string, item: QuoteItem): SharedQuote {
    const quote = this.getQuote(quoteId, userId);
    if (!quote) throw new TypeError('Quote is missing or unauthorized');
    if (!item.itemId.trim() || !item.label.trim() || item.quantity < 1 || item.unitAmountMinor < 0) throw new TypeError('Quote item fields are invalid');
    if (quote.items.some((existing) => existing.itemId === item.itemId)) throw new TypeError('Quote item already exists');
    return this.replaceDraftTotals(quote, Object.freeze([...quote.items, Object.freeze({ ...item })]));
  }

  swapBusiness(quoteId: string, userId: string, itemId: string, business: Readonly<{ businessId: string; businessName: string; location?: string; price: number }>): SharedQuote {
    const quote = this.getQuote(quoteId, userId);
    if (!quote) throw new TypeError('Quote is missing or unauthorized');
    if (!business.businessId.trim() || !business.businessName.trim() || business.price < 0) throw new TypeError('Quote business fields are invalid');
    const items = quote.items.map((item) => item.itemId === itemId ? Object.freeze({
      ...item,
      businessId: business.businessId,
      businessName: business.businessName,
      ...(business.location ? { location: business.location } : {}),
      price: business.price,
      unitAmountMinor: business.price,
      subtotal: item.quantity * business.price,
    }) : item);
    if (!items.some((item) => item.itemId === itemId)) throw new TypeError('Quote item is missing');
    return this.replaceDraftTotals(quote, items);
  }

  removeItem(quoteId: string, userId: string, itemId: string): SharedQuote {
    const quote = this.getQuote(quoteId, userId);
    if (!quote) throw new TypeError('Quote is missing or unauthorized');
    const items = quote.items.filter((item) => item.itemId !== itemId);
    if (items.length === quote.items.length) throw new TypeError('Quote item is missing');
    if (!items.length) throw new TypeError('Quote requires at least one item');
    return this.replaceDraftTotals(quote, Object.freeze(items));
  }

  private replaceDraftTotals(quote: SharedQuote, items: readonly QuoteItem[]): SharedQuote {
    const subtotalMinor = items.reduce((total, item) => total + item.quantity * item.unitAmountMinor, quote.serviceFeeMinor);
    const totalMinor = subtotalMinor + quote.transportEstimateMinor - quote.insuranceCoverageMinor + quote.taxMinor;
    if (totalMinor < 0) throw new TypeError('Quote total must not be negative');
    const updated = Object.freeze({ ...quote, items: Object.freeze(items.map((item) => Object.freeze({ ...item }))), subtotalMinor, totalMinor, status: 'draft' as const });
    this.quotes.set(quote.quoteId, updated);
    return updated;
  }

  checkoutQuote(quoteId: string, userId: string, method: 'wallet' | 'mpesa' | 'insurance' | 'financing' | 'split'): Readonly<{ status: 'blocked'; reason: 'live-payment-runtime-unconfigured'; quoteId: string }> {
    const quote = this.getQuote(quoteId, userId);
    if (!quote) throw new TypeError('Quote is missing or unauthorized');
    if (!quote.paymentOptions.includes(method === 'mpesa' ? 'mpesa' : method)) throw new TypeError('Quote payment method is unavailable');
    return Object.freeze({ status: 'blocked', reason: 'live-payment-runtime-unconfigured', quoteId: quote.quoteId });
  }

  shareQuote(quoteId: string, userId: string, shareId: string, href: string, createdAt = new Date().toISOString()): SharedQuote {
    const quote = this.getQuote(quoteId, userId);
    if (!quote) throw new TypeError('Quote is missing or unauthorized');
    if (!shareId.trim() || !href.startsWith('/')) throw new TypeError('Quote share id and rooted href are required');
    const updated = Object.freeze({ ...quote, shares: Object.freeze([...quote.shares, Object.freeze({ shareId, href, createdAt })]) });
    this.quotes.set(quoteId, updated);
    return updated;
  }

  getQuote(quoteId: string, userId: string): SharedQuote | undefined {
    const quote = this.quotes.get(quoteId);
    return quote?.userId === userId ? quote : undefined;
  }
}
