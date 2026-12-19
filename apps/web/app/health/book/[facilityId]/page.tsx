'use client';

import { use, useEffect, useState, type FormEvent } from 'react';
import Picker, { type PickerOption } from '../../../Picker';

type Facility = { readonly id: string; readonly name: string; readonly departments: readonly { readonly id: string; readonly name: string }[] };

export default function HealthBookingPage({ params }: { readonly params: Promise<{ readonly facilityId: string }> }) {
  const { facilityId } = use(params);
  const [facility, setFacility] = useState<Facility | null>(null);
  const [department, setDepartment] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredAt, setPreferredAt] = useState('');
  const [reason, setReason] = useState('');
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [requestType, setRequestType] = useState<'appointment' | 'referral'>('appointment');
  const [referralSource, setReferralSource] = useState('');
  const options: readonly PickerOption[] = (facility?.departments ?? []).map(({ id, name: label }) => ({ value: label, label }));

  useEffect(() => {
    let active = true;
    setRequestType(new URLSearchParams(window.location.search).get('type') === 'referral' ? 'referral' : 'appointment');
    fetch(`/api/health/facilities/${encodeURIComponent(facilityId)}`).then(async (response) => {
      const payload = await response.json() as { facility?: Facility; error?: string };
      if (!response.ok || !payload.facility) throw new Error(payload.error ?? 'This facility is not available for appointment requests.');
      if (active) { setFacility(payload.facility); setDepartment(payload.facility.departments[0]?.name ?? ''); }
    }).catch((cause) => { if (active) setError(cause instanceof Error ? cause.message : 'This facility could not be loaded.'); });
    return () => { active = false; };
  }, [facilityId]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(''); setConfirmation('');
    try {
      const response = await fetch('/api/health/appointments', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ facilityId, requestType, referralSource, name, phone, department, preferredAt, reason, consent, consentVersion: requestType === 'referral' ? 'health-referral-ke-2026-01' : 'health-appointment-ke-2026-01' }) });
      const result = await response.json() as { error?: string; message?: string };
      if (!response.ok) throw new Error(result.error ?? 'Your request could not be sent.');
      setConfirmation(result.message ?? 'Your appointment request was sent.');
      setName(''); setPhone(''); setReason(''); setPreferredAt(''); setConsent(false); setReferralSource('');
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Your request could not be sent.'); }
    finally { setBusy(false); }
  }

  return <section className="health-detail-page health-booking-page" aria-labelledby="health-booking-title">
    <a href={`/health/facility/${encodeURIComponent(facilityId)}`}>Back to facility</a>
    <p className="eyebrow">Health · {requestType === 'referral' ? 'Referral request' : 'Appointment request'}</p>
    <h1 id="health-booking-title">{requestType === 'referral' ? 'Request referral support' : 'Request an appointment'}</h1>
    <p>{facility?.name ?? 'Loading facility information…'} · This request does not confirm a booking. The facility will contact you.</p>
    {error && <p className="auth-message" role="alert">{error}</p>}
    {confirmation ? <div className="health-booking-confirmation" role="status"><h2>Request sent</h2><p>{confirmation}</p><a href={`/health/facility/${encodeURIComponent(facilityId)}`}>Return to facility</a></div> : <form className="health-booking-form" onSubmit={(event) => void submit(event)}>
      <label>Your name<input autoComplete="name" required minLength={2} maxLength={100} value={name} onChange={(event) => setName(event.target.value)} /></label>
      <label>Phone number<input autoComplete="tel" inputMode="tel" placeholder="0712 345 678" required value={phone} onChange={(event) => setPhone(event.target.value)} /></label>
      <label>Department<Picker label="Department" value={department} options={options} onChange={setDepartment} /></label>
      {requestType === 'referral' && <label>Referring facility or source <span className="auth-optional">optional</span><input maxLength={120} value={referralSource} onChange={(event) => setReferralSource(event.target.value)} /></label>}
      <label>Preferred date and time<input type="datetime-local" required value={preferredAt} onChange={(event) => setPreferredAt(event.target.value)} /></label>
      <label>Short reason <span className="auth-optional">optional</span><textarea maxLength={180} value={reason} onChange={(event) => setReason(event.target.value)} placeholder="A brief note for the facility. Do not include a diagnosis or medical records." /></label>
      <label className="auth-consent"><input type="checkbox" required checked={consent} onChange={(event) => setConsent(event.target.checked)} /><span>I agree to share these contact and scheduling details with this facility so it can respond. Do not include diagnoses or medical records. Personal details are deleted 90 days after request completion.</span></label>
      <button className="auth-primary" disabled={busy || !facility || options.length === 0}>{busy ? 'Sending request…' : requestType === 'referral' ? 'Send referral request' : 'Send appointment request'}</button>
      {options.length === 0 && facility && <p role="status">This facility has not published appointment departments yet.</p>}
    </form>}
  </section>;
}
