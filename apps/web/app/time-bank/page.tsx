export default function TimeBankPage() {
  return (
    <section className="surface-page" aria-labelledby="time-bank-title">
      <header className="page-heading">
        <div>
          <p className="eyebrow">Shared Kernel</p>
          <h1 id="time-bank-title">Time-Bank visibility</h1>
        </div>
        <span className="status-chip">Not available</span>
      </header>

      <p className="source-disclosure" role="status">
        No approved packages are configured. No purchase, paid placement or refund can be processed.
      </p>

      <section aria-labelledby="time-bank-boundary-title">
        <h2 id="time-bank-boundary-title">How paid visibility is constrained</h2>
        <ul>
          <li>Promotional time is a separate entitlement, not a money balance or wallet.</li>
          <li>Payment must be authoritatively confirmed before an entitlement can become active.</li>
          <li>Refunds require an authorized owner request and provider confirmation; no refund provider is configured.</li>
          <li>Any enabled paid placement must be labelled Sponsored and kept separate from organic ranking.</li>
          <li>Payment cannot buy verification, reviews, eligibility, or a service outcome.</li>
        </ul>
        <p>Package pricing and terms are unconfigured. The payment provider is not configured. The source example of KES 10/hour is illustrative, not an approved price.</p>
      </section>
    </section>
  );
}
