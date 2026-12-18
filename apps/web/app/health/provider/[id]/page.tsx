export default function HealthProviderPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <section className="health-detail-page" aria-labelledby="health-provider-title">
      <p className="eyebrow">Health provider</p>
      <h1 id="health-provider-title">Provider profile</h1>
      <p>Public provider information only. Verification, credentials and availability require authoritative provider evidence.</p>
      <div className="health-action-bar"><button type="button" disabled>Book</button><button type="button" disabled>Call</button><button type="button" disabled>Message</button></div>
    </section>
  );
}
