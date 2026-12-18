export default function HealthEmergencyPage() {
  return (
    <section className="health-emergency" aria-labelledby="health-emergency-title">
      <h1 id="health-emergency-title">Emergency help</h1>
      <p role="alert">If this is a life-threatening emergency, contact your local emergency number immediately. BidhaaLink does not dispatch emergency services.</p>
      <div className="health-emergency-actions">
        <button type="button" disabled>Medical emergency</button>
        <button type="button" disabled>Trauma</button>
        <button type="button" disabled>Mental health</button>
        <button type="button" disabled>Poisoning</button>
        <button type="button" disabled>Domestic violence</button>
        <button type="button" disabled>Child protection</button>
      </div>
    </section>
  );
}
