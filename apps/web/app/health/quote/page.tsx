export default function HealthQuotePage() {
  return (
    <section className="health-detail-page" aria-labelledby="health-quote-title">
      <p className="eyebrow">Demo Health quote</p>
      <h1 id="health-quote-title">Cross-category care quote</h1>
      <div className="health-model-grid">
        <article className="health-model-card"><h2>Medical</h2><p>Coronary Angiography — KES 120,000</p><p>Blood pressure monitor — KES 4,500</p><p>Wheelchair — KES 12,000</p></article>
        <article className="health-model-card"><h2>Pharmacy</h2><p>Metformin — KES 800</p><p>Atorvastatin — KES 1,200</p></article>
        <article className="health-model-card"><h2>Transport</h2><p>Medical transport — KES 3,000</p></article>
        <article className="health-model-card"><h2>Insurance</h2><p>Coverage — KES 100,000</p></article>
      </div>
      <p role="status">Payment and provider confirmations are not configured. This is a demo estimate, not a binding quote.</p>
    </section>
  );
}
