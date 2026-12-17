const unavailableMessage = 'Settings are not connected to trusted sign-in or persistent storage yet. Changes are disabled and will not be saved.';

export default function SafetyPrivacyPage() {
  return (
    <section className="safety-privacy-page" aria-labelledby="safety-privacy-title">
      <header className="safety-privacy-heading">
        <p className="eyebrow">Account controls</p>
        <h1 id="safety-privacy-title">Safety &amp; Privacy Centre</h1>
      </header>
      <p className="provider-note" role="note">{unavailableMessage}</p>
      <p>These are platform defaults, not a loaded account profile. Sensitive health, financial, and gambling activity is never shown here.</p>

      <div className="safety-privacy-sections">
        <section aria-labelledby="account-security-title">
          <h2 id="account-security-title">Account security</h2>
          <p>Security status is unavailable until a trusted identity provider is configured.</p>
          <button type="button" disabled>Manage sign-in and verification</button>
        </section>

        <section aria-labelledby="privacy-location-title">
          <h2 id="privacy-location-title">Privacy and location</h2>
          <label>
            Profile visibility
            <select defaultValue="private" disabled><option value="private">Private by default</option></select>
          </label>
          <label>
            Location sharing
            <select defaultValue="off" disabled><option value="off">Off by default</option></select>
          </label>
          <p>Location is not shared unless a separate, purpose-specific action is enabled.</p>
        </section>

        <section aria-labelledby="blocked-reports-title">
          <h2 id="blocked-reports-title">Blocked accounts and reports</h2>
          <p>Blocked-account and submitted-report state is unavailable until authenticated, persistent safety services are configured.</p>
          <button type="button" disabled>Review blocked accounts</button>
          <button type="button" disabled>Review report status</button>
        </section>

        <section aria-labelledby="content-preferences-title">
          <h2 id="content-preferences-title">Sensitive content</h2>
          <label>
            Sensitive-content preference
            <select defaultValue="hide" disabled><option value="hide">Hide by default</option></select>
          </label>
        </section>

        <section aria-labelledby="data-rights-title">
          <h2 id="data-rights-title">Your data</h2>
          <p>Access, correction, export, and deletion requests require a verified account and a configured data-rights service.</p>
          <button type="button" disabled>Request a copy of my data</button>
          <button type="button" disabled>Request account deletion</button>
        </section>

        <section aria-labelledby="notifications-promotions-title">
          <h2 id="notifications-promotions-title">Notifications and promotions</h2>
          <label>
            Service notifications
            <select defaultValue="on" disabled><option value="on">On for important account and safety updates</option></select>
          </label>
          <label>
            Marketing promotions
            <select defaultValue="off" disabled><option value="off">Off by default</option></select>
          </label>
        </section>

        <section aria-labelledby="child-safety-title">
          <h2 id="child-safety-title">Age-appropriate protections</h2>
          <p>Restricted features remain unavailable until an approved age-assurance service is configured. A self-entered date of birth is not treated as verification.</p>
        </section>
      </div>
    </section>
  );
}
