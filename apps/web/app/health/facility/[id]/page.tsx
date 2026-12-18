export default function HealthFacilityPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <section className="health-detail-page" aria-labelledby="health-facility-title">
      <p className="eyebrow">Demo Health facility</p>
      <h1 id="health-facility-title">Health facility profile</h1>
      <p>This source-bounded page displays public discovery information only. Live HMS, booking and patient records are not connected.</p>
      <nav aria-label="Facility sections" className="health-detail-tabs">
        <a href="#about">About</a><a href="#departments">Departments</a><a href="#services">Services</a><a href="#doctors">Doctors</a><a href="#handoffs">Handoffs</a><a href="#contact">Contact</a>
      </nav>
      <div className="health-detail-grid">
        <article id="about"><h2>About</h2><p>Public mission and facility information.</p></article>
        <article id="departments"><h2>Departments</h2><p>Department profiles are loaded from the Health data model.</p></article>
        <article id="services"><h2>Services</h2><p>Preparation, risks, benefits and alternatives must be disclosed when available.</p></article>
        <article id="doctors"><h2>Doctors</h2><p>Public professional profiles only.</p></article>
        <article id="handoffs"><h2>Handoffs</h2><p>Large-facility handoffs remain external and require disclaimer consent.</p></article>
        <article id="contact"><h2>Contact</h2><p>No live phone, address or directions are asserted.</p></article>
      </div>
    </section>
  );
}
