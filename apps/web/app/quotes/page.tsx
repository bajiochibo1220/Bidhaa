'use client';

import { useState } from 'react';
import { useBuildQuote, useCheckoutQuote } from '../useQuote';
import { createPrompt065QuoteBreakdown } from '../../../../packages/shared-kernel/src/quotes/index';

const demoItems = [
  { itemId: 'tuition', label: 'Tuition', quantity: 1, unitAmountMinor: 28000000, category: 'Education' },
] as const;

export default function QuotesPage() {
  const builder = useBuildQuote();
  const [quoteId, setQuoteId] = useState('');
  const checkout = useCheckoutQuote(quoteId);
  const breakdown = createPrompt065QuoteBreakdown();

  const build = async () => {
    const quote = await builder.build(demoItems);
    setQuoteId(quote.quoteId);
  };

  return (
    <section className="quotes-page" aria-labelledby="quotes-title">
      <header>
        <p className="eyebrow">Shared quote</p>
        <h1 id="quotes-title">BSc Computer Science Quote</h1>
      </header>
      <p className="provider-note">Payment, order, delivery and PDF providers are unconfigured. This page stages a quote only.</p>
      <div className="quote-layout">
        <article className="quote-items">
          <h2>Requirements</h2>
          <p><strong>Tuition:</strong> KES {breakdown.tuitionKes.toLocaleString()}</p>
          {breakdown.requirements.map((item) => (
            <div className="quote-item" key={item.name}>
              <strong>{item.name}</strong>
              <span>{item.businessName} · KES {item.priceKes.toLocaleString()}</span>
            </div>
          ))}
          <p>Requirement subtotal: KES {breakdown.requirementSubtotalKes.toLocaleString()}</p>
          <p>Hostel: KES {breakdown.hostelKes.toLocaleString()} · Insurance: KES {breakdown.insuranceKes.toLocaleString()} · Transport: KES {breakdown.transportKes.toLocaleString()}</p>
          <p>Scholarship: -KES {Math.abs(breakdown.scholarshipKes).toLocaleString()} · HELB: -KES {Math.abs(breakdown.helbKes).toLocaleString()}</p>
          {(builder.quote?.items ?? demoItems).map((item) => (
            <div className="quote-item" key={item.itemId}>
              <strong>{item.label}</strong>
              <span>Quantity: {item.quantity}</span>
            </div>
          ))}
        </article>
        <aside className="quote-summary">
          <h2>Summary</h2>
          {builder.quote ? (
            <>
              <p>Subtotal: KES {(builder.quote.subtotalMinor / 100).toLocaleString()}</p>
              <p>Total: KES {(builder.quote.totalMinor / 100).toLocaleString()}</p>
            </>
          ) : <p>Exact fixture total: KES {breakdown.totalKes.toLocaleString()}</p>}
          {builder.error && <p role="alert">{builder.error}</p>}
          <button type="button" onClick={() => void build()} disabled={builder.loading}>
            {builder.loading ? 'Building…' : 'Build quote'}
          </button>
          {builder.quote && (
            <>
              <button type="button" onClick={() => void checkout.checkout('wallet')} disabled={checkout.loading}>Checkout with wallet</button>
              <button type="button" onClick={() => void checkout.checkout('split')} disabled={checkout.loading}>Split payment</button>
            </>
          )}
          {checkout.error && <p role="alert">{checkout.error}</p>}
        </aside>
      </div>
    </section>
  );
}
