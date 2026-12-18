export default function HealthBookingPage({ params }: { params: Promise<{ facilityId: string }> }) {
  return (
    <section className="health-detail-page" aria-labelledby="health-booking-title">
      <p className="eyebrow">Health booking</p>
      <h1 id="health-booking-title">Appointment booking</h1>
      <ol><li>Select service</li><li>Select provider</li><li>Date and time</li><li>Requirements checklist</li><li>Consent</li><li>Payment</li><li>Confirmation</li></ol>
      <p role="status">Booking is unavailable until a facility and provider authorization/provider adapter are configured.</p>
    </section>
  );
}
