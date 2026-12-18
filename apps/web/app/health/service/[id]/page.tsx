export default function HealthServicePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <section className="health-detail-page" aria-labelledby="health-service-title">
      <p className="eyebrow">Health service</p>
      <h1 id="health-service-title">Service detail</h1>
      <p>Overview, preparation, what to expect, risks, benefits, alternatives, related services and requirements will be shown from authorized facility records.</p>
      <div className="health-action-bar"><button type="button" disabled>Book this service</button><button type="button" disabled>Get full quote</button></div>
    </section>
  );
}
