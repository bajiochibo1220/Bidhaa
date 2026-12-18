export default function HealthPage() {
  return (
    <section className="health-page" aria-labelledby="health-title">
      <header className="health-heading">
        <p className="eyebrow">Health category</p>
        <h1 id="health-title">Care discovery and safe handoff</h1>
        <p>BidhaaLink provides public health visibility and navigation. It does not replace a hospital management system or claim access to patient records.</p>
        <nav className="health-quick-actions" aria-label="Health quick actions">
          <a href="/health/search">Search Health</a>
          <a href="/health/emergency">Emergency</a>
          <a href="/health/facility/demo-health-hospital-1">Demo facility</a>
        </nav>
      </header>

      <div className="health-model-grid">
        <article className="health-model-card">
          <h2>Large hospital network</h2>
          <p>Maintain a rich public profile for departments, services, professionals and public information.</p>
          <ul>
            <li>Patient Portal handoff</li>
            <li>Appointment handoff</li>
            <li>Lab results handoff</li>
            <li>Telehealth handoff</li>
          </ul>
          <strong>Patient records remain in the hospital system.</strong>
        </article>

        <article className="health-model-card">
          <h2>Small clinic</h2>
          <p>Use the public profile and, only when authorized, the platform's bounded operational tools.</p>
          <ul>
            <li>Appointments</li>
            <li>Basic patient records</li>
            <li>Billing and prescriptions</li>
            <li>Simple analytics</li>
          </ul>
          <strong>Every sensitive workflow requires authorization and audit controls.</strong>
        </article>
      </div>

      <section className="health-admin-model" aria-labelledby="health-admin-title">
        <h2 id="health-admin-title">Adaptive Health administration</h2>
        <p>The Super Admin can create Department Admins and the listed functional heads. The Finance role is private to the Super Admin and never appears as a separate admin.</p>
        <ul>
          <li>Department Admin — replicated department layout</li>
          <li>Provider Admin — replicated provider layout</li>
          <li>Nurse Admin — replicated nurse layout</li>
          <li>Head of Providers, Staff, Insurance, Analytics, Partnerships, Referrals, Emergency, Facilities, Media, Jobs and Requirements</li>
        </ul>
      </section>

      <p className="health-disclosure" role="note">
        Live HMS destinations, medical records and booking results are not configured. No emergency guidance or health diagnosis is provided by this page.
      </p>
    </section>
  );
}
