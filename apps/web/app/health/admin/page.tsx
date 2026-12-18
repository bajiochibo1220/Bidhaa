export default function HealthAdminPage() {
  return (
    <section className="health-detail-page" aria-labelledby="health-admin-dashboard-title">
      <p className="eyebrow">Health administration demo</p>
      <h1 id="health-admin-dashboard-title">Facility administration</h1>
      <p>Scoped administration requires trusted identity and authorization. Finance remains private to the Super Admin.</p>
      <div className="health-detail-grid">
        <article><h2>Department</h2><p>Replicated department dashboard.</p></article>
        <article><h2>Providers</h2><p>Public-profile and consultation scope.</p></article>
        <article><h2>Appointments</h2><p>Unavailable until a scheduling provider is configured.</p></article>
        <article><h2>Records</h2><p>Small-clinic operational tools require explicit authorization and audit controls.</p></article>
      </div>
    </section>
  );
}
