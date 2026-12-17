export default function SecurityVaultPage() {
  return (
    <section className="security-vault-page" aria-labelledby="security-vault-title">
      <header className="security-vault-heading">
        <p className="eyebrow">Identity and protection</p>
        <h1 id="security-vault-title">Security Vault</h1>
        <p>Verified status and sensitive account changes require trusted services and an authorized reviewer.</p>
      </header>

      <div className="security-vault-grid">
        <section className="security-vault-card" aria-labelledby="organization-verification-title">
          <h2 id="organization-verification-title">Organization verification</h2>
          <p role="status">Unavailable: no approved organization-verification provider is configured.</p>
          <p>No organization is marked as verified by this demo. Verification evidence must come from an authorized provider or reviewer.</p>
        </section>

        <section className="security-vault-card" aria-labelledby="sensitive-changes-title">
          <h2 id="sensitive-changes-title">Sensitive account changes</h2>
          <p role="status">Locked: trusted sign-in and step-up verification are not configured.</p>
          <p>Changes remain pending until an independent authorized reviewer approves them. Old-contact notices are queued through the shared notifications service; no delivery provider is connected.</p>
          <p>Email, recovery, and other sensitive account changes cannot be completed here.</p>
        </section>
      </div>

      <p className="security-vault-disclosure">
        The demo stores no passwords, one-time codes, or raw identity documents. Status changes require authorization, a short-lived step-up check, and an audit record.
      </p>
    </section>
  );
}
