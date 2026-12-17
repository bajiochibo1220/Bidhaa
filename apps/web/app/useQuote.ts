'use client';

import { useCallback, useEffect, useState } from 'react';

export interface QuoteItem {
  readonly itemId: string;
  readonly label: string;
  readonly quantity: number;
  readonly unitAmountMinor: number;
  readonly businessName?: string;
  readonly location?: string;
  readonly category?: string;
}

export interface SharedQuote {
  readonly quoteId: string;
  readonly userId: string;
  readonly sourceType: string;
  readonly sourceId: string;
  readonly currency: string;
  readonly items: readonly QuoteItem[];
  readonly subtotalMinor: number;
  readonly totalMinor: number;
  readonly status: 'draft' | 'finalized' | 'paid' | 'expired' | 'cancelled' | 'blocked';
  readonly paymentOptions: readonly string[];
}

export function useQuote(id?: string) {
  const [quote, setQuote] = useState<SharedQuote | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const headers = useCallback(() => ({
    'x-bidhaalink-user-id': 'demo-public-user',
    'x-bidhaalink-role': 'public',
  }), []);

  const refresh = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/quote/${encodeURIComponent(id)}`, { headers: headers() as HeadersInit });
      if (!response.ok) throw new Error('Could not load quote');
      const payload = await response.json() as { quote: SharedQuote };
      setQuote(payload.quote);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load quote');
    } finally {
      setLoading(false);
    }
  }, [headers, id]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return Object.freeze({ quote, loading, error, refresh });
}

export function useBuildQuote() {
  const [quote, setQuote] = useState<SharedQuote | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const build = useCallback(async (items: readonly QuoteItem[], sourceId = 'bsc-cs') => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/quote/build', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-bidhaalink-user-id': 'demo-public-user',
          'x-bidhaalink-role': 'public',
        },
        body: JSON.stringify({
          quoteId: crypto.randomUUID(),
          sourceType: 'course',
          sourceId,
          currency: 'KES',
          items,
          serviceFeeMinor: 500000,
          transportEstimateMinor: 0,
          insuranceCoverageMinor: 0,
          taxMinor: 0,
          paymentOptions: ['wallet', 'mpesa', 'financing', 'split'],
        }),
      });
      if (!response.ok) {
        const payload = await response.json() as { error?: string };
        throw new Error(payload.error ?? 'Could not build quote');
      }
      const payload = await response.json() as { quote: SharedQuote };
      setQuote(payload.quote);
      return payload.quote;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not build quote');
      throw cause;
    } finally {
      setLoading(false);
    }
  }, []);

  return Object.freeze({ quote, loading, error, build });
}

export function useCheckoutQuote(id: string) {
  const [status, setStatus] = useState<'idle' | 'blocked'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const checkout = useCallback(async (method: 'wallet' | 'mpesa' | 'insurance' | 'financing' | 'split') => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/quote/${encodeURIComponent(id)}/checkout`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-bidhaalink-user-id': 'demo-public-user',
          'x-bidhaalink-role': 'public',
        },
        body: JSON.stringify({ method }),
      });
      const payload = await response.json() as { reason?: string; error?: string };
      if (!response.ok) {
        setStatus('blocked');
        setError(payload.reason ?? payload.error ?? 'Live payment runtime is unconfigured');
        return payload;
      }
      setStatus('blocked');
      return payload;
    } finally {
      setLoading(false);
    }
  }, [id]);

  return Object.freeze({ status, error, loading, checkout });
}
