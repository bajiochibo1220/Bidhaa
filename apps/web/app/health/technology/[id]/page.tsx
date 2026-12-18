export default function HealthTechnologyPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <section className="health-detail-page" aria-labelledby="health-technology-title">
      <p className="eyebrow">Health technology</p>
      <h1 id="health-technology-title">Technology detail</h1>
      <p>Public descriptions, benefits, risks, preparation and recovery require authoritative facility evidence.</p>
    </section>
  );
}
