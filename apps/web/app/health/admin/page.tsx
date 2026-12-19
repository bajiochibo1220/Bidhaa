'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Picker from '../../Picker';

type HealthFacility = { readonly id: string; readonly name: string; readonly type: string; readonly verified: boolean; readonly isOwner: boolean; readonly canViewAppointments: boolean; readonly canManageAppointments: boolean; readonly canViewProfile: boolean; readonly canManageProfile: boolean };
type Appointment = { readonly id: string; readonly requestType: 'appointment' | 'referral'; readonly referralSource: string | null; readonly name: string | null; readonly phone: string | null; readonly reason: string | null; readonly department: string; readonly preferredAt: string; readonly status: string; readonly requestedAt: string; readonly personalDataDeletedAt: string | null };
type StaffMember = { readonly id: string; readonly role: string; readonly fullName: string; readonly phoneE164: string | null; readonly permissions: readonly string[] };
type FacilityProfile = { id: string; name: string; about: string; mission: string; vision: string; locationId: string; contactPhone: string; contactEmail: string; contactWhatsApp: string; website: string; hours: string; insuranceAccepted: string; paymentMethods: string; referralPolicy: string; referralContact: string; referralRequirements: string; emergencyPhone: string; emergencyServices: string; open24Hours: boolean; ambulanceAvailable: boolean; facilityFeatures: string };
const copy = { title: 'Health dashboard', appointments: 'Appointment requests', loadingFacilities: 'Loading facilities…', loadingRequests: 'Loading appointment requests…', accessDenied: 'Your account does not have permission to view appointment details for this facility.', empty: 'There are no appointment requests yet.', requestExpired: 'Personal details were removed under the retention policy.' } as const;
function selectedCanViewProfile(facilities: readonly HealthFacility[], facilityId: string) { return facilities.find((facility) => facility.id === facilityId)?.canViewProfile ?? false; }

export default function HealthAdminPage() {
  const [facilities, setFacilities] = useState<readonly HealthFacility[]>([]);
  const [facilityId, setFacilityId] = useState('');
  const [requests, setRequests] = useState<readonly Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingRequests, setLoadingRequests] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [rescheduling, setRescheduling] = useState('');
  const [rescheduleTime, setRescheduleTime] = useState('');
  const [module, setModule] = useState<'appointments' | 'profile' | 'departments' | 'providers' | 'services' | 'camps' | 'jobs' | 'notices' | 'partners' | 'assets' | 'staff'>('appointments');
  const [profile, setProfile] = useState<FacilityProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileSaving, setProfileSaving] = useState(false);
  const [catalogItems, setCatalogItems] = useState<readonly Record<string, unknown>[]>([]);
  const [catalogLoading, setCatalogLoading] = useState(false);
  const [catalogForm, setCatalogForm] = useState<Record<string, string>>({ name: '', type: '', title: '', specialty: '', description: '', languages: '', price: '', duration: '', date: '', locationId: '', servicesOffered: '', registrationUrl: '', severity: 'information', area: '', expiresAt: '', deadline: '', salaryRange: '', applyMethod: '', contactEmail: '', url: '', category: '', assetTag: '', condition: 'operational', lastServicedAt: '', maintenanceDue: '' });
  const [campFree, setCampFree] = useState(true);
  const [campRegistration, setCampRegistration] = useState(false);
  const [staff, setStaff] = useState<readonly StaffMember[]>([]);
  const [staffPhone, setStaffPhone] = useState('');
  const [staffRole, setStaffRole] = useState<'business_manager' | 'business_staff'>('business_staff');
  const [staffCanViewAppointments, setStaffCanViewAppointments] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/health/admin/facilities', { cache: 'no-store' }).then(async (response) => {
      const payload = await response.json() as { facilities?: HealthFacility[]; error?: string };
      if (response.status === 401) { window.location.assign('/login?next=%2Fhealth%2Fadmin'); return []; }
      if (!response.ok) throw new Error(payload.error ?? 'Facilities could not be loaded.');
      return payload.facilities ?? [];
    }).then((items) => { if (active) { setFacilities(items); setFacilityId(items[0]?.id ?? ''); } }).catch((cause) => { if (active) setError(cause instanceof Error ? cause.message : 'Facilities could not be loaded.'); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!facilityId) { setRequests([]); return; }
    let active = true;
    setLoadingRequests(true); setError(''); setNotice('');
    fetch(`/api/health/admin/appointments?facilityId=${encodeURIComponent(facilityId)}`, { cache: 'no-store' }).then(async (response) => {
      const payload = await response.json() as { requests?: Appointment[]; error?: string };
      if (!response.ok) throw new Error(payload.error ?? 'Appointment requests could not be loaded.');
      return payload.requests ?? [];
    }).then((items) => { if (active) setRequests(items); }).catch((cause) => { if (active) setError(cause instanceof Error ? cause.message : 'Appointment requests could not be loaded.'); }).finally(() => { if (active) setLoadingRequests(false); });
    return () => { active = false; };
  }, [facilityId]);

  useEffect(() => {
    if (!facilityId || !selectedCanViewProfile(facilities, facilityId)) { setProfile(null); return; }
    let active = true; setProfileLoading(true);
    fetch(`/api/health/admin/profile?facilityId=${encodeURIComponent(facilityId)}`, { cache: 'no-store' }).then(async (response) => {
      const payload = await response.json() as { profile?: Record<string, unknown>; error?: string };
      if (!response.ok || !payload.profile) throw new Error(payload.error ?? 'Facility profile could not be loaded.');
      const item = payload.profile;
      const hours = typeof item.hours === 'object' && item.hours !== null && 'summary' in item.hours ? String(item.hours.summary) : typeof item.hours === 'string' ? item.hours : '';
      return { id: String(item.id), name: String(item.name), about: String(item.about ?? ''), mission: String(item.mission ?? ''), vision: String(item.vision ?? ''), locationId: String(item.locationId ?? ''), contactPhone: String(item.contactPhone ?? ''), contactEmail: String(item.contactEmail ?? ''), contactWhatsApp: String(item.contactWhatsApp ?? ''), website: String(item.website ?? ''), hours, insuranceAccepted: Array.isArray(item.insuranceAccepted) ? item.insuranceAccepted.join(', ') : '', paymentMethods: Array.isArray(item.paymentMethods) ? item.paymentMethods.join(', ') : '', referralPolicy: String(item.referralPolicy ?? ''), referralContact: String(item.referralContact ?? ''), referralRequirements: Array.isArray(item.referralRequirements) ? item.referralRequirements.join(', ') : '', emergencyPhone: String(item.emergencyPhone ?? ''), emergencyServices: Array.isArray(item.emergencyServices) ? item.emergencyServices.join(', ') : '', open24Hours: item.open24Hours === true, ambulanceAvailable: item.ambulanceAvailable === true, facilityFeatures: Array.isArray(item.facilityFeatures) ? item.facilityFeatures.join(', ') : '' } satisfies FacilityProfile;
    }).then((item) => { if (active) setProfile(item); }).catch((cause) => { if (active) setError(cause instanceof Error ? cause.message : 'Facility profile could not be loaded.'); }).finally(() => { if (active) setProfileLoading(false); });
    return () => { active = false; };
  }, [facilities, facilityId]);

  useEffect(() => {
    if (!facilityId || !['departments', 'providers', 'services', 'camps', 'jobs', 'notices', 'partners', 'assets'].includes(module) || !selectedCanViewProfile(facilities, facilityId)) { setCatalogItems([]); return; }
    let active = true; setCatalogLoading(true);
    const operations = ['camps', 'jobs', 'notices', 'partners', 'assets'].includes(module);
    fetch(`/api/health/admin/${operations ? 'operations' : 'catalog'}?facilityId=${encodeURIComponent(facilityId)}&resource=${module}`, { cache: 'no-store' }).then(async (response) => {
      const payload = await response.json() as { items?: Record<string, unknown>[]; error?: string };
      if (!response.ok) throw new Error(payload.error ?? 'Health records could not be loaded.');
      return payload.items ?? [];
    }).then((items) => { if (active) setCatalogItems(items); }).catch((cause) => { if (active) setError(cause instanceof Error ? cause.message : 'Health records could not be loaded.'); }).finally(() => { if (active) setCatalogLoading(false); });
    return () => { active = false; };
  }, [facilities, facilityId, module]);

  useEffect(() => {
    if (!facilityId || module !== 'staff' || !facilities.find((item) => item.id === facilityId)?.isOwner) { setStaff([]); return; }
    let active = true;
    fetch(`/api/health/admin/staff?facilityId=${encodeURIComponent(facilityId)}`, { cache: 'no-store' }).then(async (response) => {
      const payload = await response.json() as { staff?: StaffMember[]; error?: string };
      if (!response.ok) throw new Error(payload.error ?? 'Staff access could not be loaded.');
      return payload.staff ?? [];
    }).then((items) => { if (active) setStaff(items); }).catch((cause) => { if (active) setError(cause instanceof Error ? cause.message : 'Staff access could not be loaded.'); });
    return () => { active = false; };
  }, [facilities, facilityId, module]);

  async function updateStatus(item: Appointment, status: string, preferredAt?: string) {
    setNotice(''); setError('');
    try {
      const response = await fetch('/api/health/admin/appointments', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: item.id, facilityId, status, ...(preferredAt ? { preferredAt } : {}) }) });
      const payload = await response.json() as { error?: string };
      if (!response.ok) throw new Error(payload.error ?? 'Appointment could not be updated.');
      setRequests((current) => current.map((request) => request.id === item.id ? { ...request, status, ...(preferredAt ? { preferredAt: new Date(preferredAt).toISOString() } : {}) } : request));
      setRescheduling(''); setRescheduleTime('');
      setNotice('Appointment status updated. Contact the requester using the phone shown to coordinate the time.');
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Appointment could not be updated.'); }
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!profile) return;
    setProfileSaving(true); setError(''); setNotice('');
    const { id: _id, name: _name, ...values } = profile;
    try {
      const response = await fetch('/api/health/admin/profile', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ facilityId, ...values }) });
      const payload = await response.json() as { error?: string };
      if (!response.ok) throw new Error(payload.error ?? 'Facility profile could not be saved.');
      setNotice('Health profile saved. Your public listing now reflects these details.');
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Facility profile could not be saved.'); }
    finally { setProfileSaving(false); }
  }

  async function addCatalogItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError('');
    try {
      const operations = ['camps', 'jobs', 'notices', 'partners', 'assets'].includes(module);
      const response = await fetch(`/api/health/admin/${operations ? 'operations' : 'catalog'}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ facilityId, resource: module, ...catalogForm, ...(module === 'camps' ? { free: campFree, registrationRequired: campRegistration } : {}) }) });
      const payload = await response.json() as { item?: Record<string, unknown>; error?: string };
      if (!response.ok || !payload.item) throw new Error(payload.error ?? 'Health record could not be saved.');
      setCatalogItems((current) => [...current, payload.item!]); setCatalogForm({ name: '', type: '', title: '', specialty: '', description: '', languages: '', price: '', duration: '', date: '', locationId: '', servicesOffered: '', registrationUrl: '', severity: 'information', area: '', expiresAt: '', deadline: '', salaryRange: '', applyMethod: '', contactEmail: '' });
      setNotice('Health record saved to the public facility profile.');
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Health record could not be saved.'); }
  }

  async function archiveCatalogItem(id: string) {
    const params = new URLSearchParams({ facilityId, resource: module, id });
    const operations = ['camps', 'jobs', 'notices', 'partners', 'assets'].includes(module);
    const response = await fetch(`/api/health/admin/${operations ? 'operations' : 'catalog'}?${params}`, { method: 'DELETE' });
    const payload = await response.json() as { error?: string };
    if (!response.ok) { setError(payload.error ?? 'Health record could not be removed.'); return; }
    setCatalogItems((current) => current.filter((item) => item.id !== id));
  }

  async function saveStaff(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setNotice('');
    const permissions = staffRole === 'business_staff' && staffCanViewAppointments ? ['appointments:read'] : [];
    const response = await fetch('/api/health/admin/staff', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ facilityId, phone: staffPhone, role: staffRole, permissions }) });
    const payload = await response.json() as { error?: string };
    if (!response.ok) { setError(payload.error ?? 'Staff access could not be updated.'); return; }
    setStaffPhone(''); setNotice('Staff permissions updated. The person can now use the Health workspace.');
    const refreshed = await fetch(`/api/health/admin/staff?facilityId=${encodeURIComponent(facilityId)}`, { cache: 'no-store' }).then((response) => response.json()) as { staff?: StaffMember[] };
    setStaff(refreshed.staff ?? []);
  }

  async function revokeStaff(id: string) {
    const params = new URLSearchParams({ facilityId, id });
    const response = await fetch(`/api/health/admin/staff?${params}`, { method: 'DELETE' });
    const payload = await response.json() as { error?: string };
    if (!response.ok) { setError(payload.error ?? 'Staff access could not be revoked.'); return; }
    setStaff((current) => current.filter((item) => item.id !== id));
  }

  const selected = facilities.find((facility) => facility.id === facilityId);
  return <section className="health-detail-page health-admin-page" aria-labelledby="health-admin-dashboard-title">
    <p className="eyebrow">Health · Business dashboard</p><h1 id="health-admin-dashboard-title">{copy.title}</h1>
    {loading && <p role="status">{copy.loadingFacilities}</p>}
    {!loading && facilities.length === 0 && !error && <div className="health-admin-empty"><h2>No Health workspace is linked to this account</h2><p>Register a Health business or ask its owner to invite you with an appropriate role.</p><a href="/business/register">Register a Health business</a></div>}
    {facilities.length > 0 && <>
      <div className="health-admin-facility-list" aria-label="Health facilities">{facilities.map((facility) => <button key={facility.id} type="button" aria-pressed={facilityId === facility.id} onClick={() => setFacilityId(facility.id)}>{facility.name}<span>{facility.type}{facility.verified ? ' · Verified' : ' · Pending verification'}</span></button>)}</div>
      {selected && <nav className="health-admin-module-tabs" aria-label="Health workspace modules">{selected.canViewAppointments && <button type="button" aria-pressed={module === 'appointments'} onClick={() => setModule('appointments')}>Appointments</button>}{selected.canViewProfile && <><button type="button" aria-pressed={module === 'profile'} onClick={() => setModule('profile')}>Public profile</button><button type="button" aria-pressed={module === 'departments'} onClick={() => setModule('departments')}>Departments</button><button type="button" aria-pressed={module === 'providers'} onClick={() => setModule('providers')}>Doctors and staff</button><button type="button" aria-pressed={module === 'services'} onClick={() => setModule('services')}>Services and prices</button><button type="button" aria-pressed={module === 'camps'} onClick={() => setModule('camps')}>Health camps</button><button type="button" aria-pressed={module === 'jobs'} onClick={() => setModule('jobs')}>Jobs</button><button type="button" aria-pressed={module === 'notices'} onClick={() => setModule('notices')}>Health notices</button><button type="button" aria-pressed={module === 'partners'} onClick={() => setModule('partners')}>Referral partners</button><button type="button" aria-pressed={module === 'assets'} onClick={() => setModule('assets')}>Facility assets</button></>}{selected.isOwner && <button type="button" aria-pressed={module === 'staff'} onClick={() => setModule('staff')}>Staff and roles</button>}<a href={`/health/facility/${encodeURIComponent(selected.id)}`} target="_blank" rel="noreferrer">Preview profile</a></nav>}
      {selected && module === 'profile' && <section className="health-admin-module" aria-labelledby="health-profile-editor-title"><header><div><p>{selected.name}</p><h2 id="health-profile-editor-title">Public Health profile</h2></div></header>{!selected.canManageProfile && <p>You have read-only access to this profile.</p>}{profileLoading && <p role="status">Loading facility profile…</p>}{profile && <form className="health-admin-profile-form" onSubmit={(event) => void saveProfile(event)}>{([['about', 'About the facility'], ['mission', 'Mission'], ['vision', 'Vision'], ['locationId', 'Town and county'], ['contactPhone', 'Public phone'], ['contactWhatsApp', 'WhatsApp'], ['contactEmail', 'Public email'], ['website', 'Website'], ['hours', 'Opening hours'], ['insuranceAccepted', 'Accepted insurance'], ['paymentMethods', 'Payment methods'], ['referralPolicy', 'Referral policy'], ['referralContact', 'Referral contact'], ['referralRequirements', 'Referral requirements'], ['emergencyPhone', 'Emergency phone'], ['emergencyServices', 'Emergency services'], ['facilityFeatures', 'Facilities and access']] as const).map(([key, label]) => <label key={key}>{label}{['about', 'mission', 'vision', 'referralPolicy', 'referralRequirements', 'emergencyServices', 'facilityFeatures'].includes(key) ? <textarea rows={key === 'about' || key === 'mission' || key === 'vision' ? 3 : 2} value={String(profile[key])} onChange={(event) => setProfile((current) => current ? { ...current, [key]: event.target.value } : current)} disabled={!selected.canManageProfile} /> : <input value={String(profile[key])} onChange={(event) => setProfile((current) => current ? { ...current, [key]: event.target.value } : current)} disabled={!selected.canManageProfile} />}</label>)}<label className="auth-consent"><input type="checkbox" checked={profile.open24Hours} onChange={(event) => setProfile((current) => current ? { ...current, open24Hours: event.target.checked } : current)} disabled={!selected.canManageProfile}/><span>Open 24 hours</span></label><label className="auth-consent"><input type="checkbox" checked={profile.ambulanceAvailable} onChange={(event) => setProfile((current) => current ? { ...current, ambulanceAvailable: event.target.checked } : current)} disabled={!selected.canManageProfile}/><span>Ambulance available</span></label>{selected.canManageProfile && <button className="auth-primary" type="submit" disabled={profileSaving}>{profileSaving ? 'Saving…' : 'Save public profile'}</button>}</form>}</section>}
      {selected && module === 'staff' && selected.isOwner && <section className="health-admin-module" aria-labelledby="health-staff-title"><header><div><p>{selected.name}</p><h2 id="health-staff-title">Staff and roles</h2></div></header><p>Staff need an active BidhaaLink account. Appointment details remain hidden unless you grant the appointment permission.</p><div className="health-catalog-list">{staff.map((item) => <article key={item.id}><div><h3>{item.fullName}</h3><p>{item.phoneE164} · {item.role === 'business_manager' ? 'Manager' : 'Staff'}</p><p>{item.permissions.includes('appointments:read') || item.role === 'business_manager' ? 'Can view appointment details' : 'Cannot view appointment details'}</p></div><button type="button" onClick={() => void revokeStaff(item.id)}>Revoke access</button></article>)}</div><form className="health-catalog-form" onSubmit={(event) => void saveStaff(event)}><h3>Add or update staff access</h3><label>Staff phone<input inputMode="tel" placeholder="0712 345 678" value={staffPhone} onChange={(event) => setStaffPhone(event.target.value)} required/></label><label>Role<Picker label="Staff role" value={staffRole} options={[{ value: 'business_staff', label: 'Staff' }, { value: 'business_manager', label: 'Manager' }]} onChange={(value) => setStaffRole(value === 'business_manager' ? 'business_manager' : 'business_staff')}/></label>{staffRole === 'business_staff' && <label className="auth-consent"><input type="checkbox" checked={staffCanViewAppointments} onChange={(event) => setStaffCanViewAppointments(event.target.checked)}/><span>Can view appointment requests and requester contact details</span></label>}<button className="auth-primary" type="submit">Save staff access</button></form></section>}
      {selected && ['departments', 'providers', 'services'].includes(module) && <section className="health-admin-module" aria-labelledby="health-catalog-title"><header><div><p>{selected.name}</p><h2 id="health-catalog-title">{module === 'departments' ? 'Departments' : module === 'providers' ? 'Doctors and staff' : 'Services and prices'}</h2></div></header>{catalogLoading && <p role="status">Loading…</p>}{!catalogLoading && catalogItems.length === 0 && <div className="health-admin-empty"><p>Nothing has been added to this section yet.</p></div>}<div className="health-catalog-list">{catalogItems.map((item) => <article key={String(item.id)}><div><h3>{String(item.name ?? 'Health listing')}</h3><p>{module === 'departments' ? String(item.type ?? '') : module === 'providers' ? `${String(item.title ?? '')} · ${String(item.specialty ?? '')}` : item.price === null || item.price === undefined ? 'Contact facility for pricing' : `KSh ${new Intl.NumberFormat('en-KE').format(Number(item.price))}`}</p>{typeof item.description === 'string' && <p>{item.description}</p>}</div>{selected.canManageProfile && <button type="button" onClick={() => void archiveCatalogItem(String(item.id))}>Remove</button>}</article>)}</div>{selected.canManageProfile && <form className="health-catalog-form" onSubmit={(event) => void addCatalogItem(event)}><h3>Add to {module === 'departments' ? 'departments' : module === 'providers' ? 'doctors and staff' : 'services'}</h3><label>Name<input required maxLength={160} value={catalogForm.name} onChange={(event) => setCatalogForm((current) => ({ ...current, name: event.target.value }))}/></label>{module === 'departments' && <><label>Department type<input value={catalogForm.type} onChange={(event) => setCatalogForm((current) => ({ ...current, type: event.target.value }))}/></label><label>Location<input value={catalogForm.location ?? ''} onChange={(event) => setCatalogForm((current) => ({ ...current, location: event.target.value }))}/></label></>}{module === 'providers' && <><label>Professional title<input required value={catalogForm.title} onChange={(event) => setCatalogForm((current) => ({ ...current, title: event.target.value }))}/></label><label>Specialty<input required value={catalogForm.specialty} onChange={(event) => setCatalogForm((current) => ({ ...current, specialty: event.target.value }))}/></label><label>Qualifications<input value={catalogForm.qualifications ?? ''} onChange={(event) => setCatalogForm((current) => ({ ...current, qualifications: event.target.value }))}/></label><label>Languages<input placeholder="English, Kiswahili" value={catalogForm.languages} onChange={(event) => setCatalogForm((current) => ({ ...current, languages: event.target.value }))}/></label></>}{module === 'services' && <><label>Description<textarea value={catalogForm.description} onChange={(event) => setCatalogForm((current) => ({ ...current, description: event.target.value }))}/></label><label>Price in KSh<input inputMode="numeric" value={catalogForm.price} onChange={(event) => setCatalogForm((current) => ({ ...current, price: event.target.value }))}/></label><label>Duration in minutes<input inputMode="numeric" value={catalogForm.duration} onChange={(event) => setCatalogForm((current) => ({ ...current, duration: event.target.value }))}/></label></>}{module === 'departments' && <label>Description<textarea value={catalogForm.description} onChange={(event) => setCatalogForm((current) => ({ ...current, description: event.target.value }))}/></label>}<button className="auth-primary" type="submit">Save</button></form>}</section>}
      {selected && ['camps', 'jobs', 'notices'].includes(module) && <section className="health-admin-module" aria-labelledby="health-operations-title">
        <header><div><p>{selected.name}</p><h2 id="health-operations-title">{module === 'camps' ? 'Health camps' : module === 'jobs' ? 'Health jobs' : 'Health notices'}</h2></div></header>
        {catalogLoading && <p role="status">Loading records…</p>}
        {!catalogLoading && catalogItems.length === 0 && <div className="health-admin-empty"><p>No active records in this section.</p></div>}
        <div className="health-catalog-list">{catalogItems.map((item) => <article key={String(item.id)}><div><h3>{String(item.name ?? item.title ?? 'Health record')}</h3><p>{module === 'camps' ? `${item.date ? new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium' }).format(new Date(String(item.date))) : ''} · ${item.free ? 'No fee' : 'Fees apply'}` : module === 'jobs' ? `${String(item.type ?? '')}${item.location ? ` · ${String(item.location)}` : ''}` : `${String(item.severity ?? '')}${item.area ? ` · ${String(item.area)}` : ''}`}</p><p>{String(item.description ?? '')}</p></div>{selected.canManageProfile && <button type="button" onClick={() => void archiveCatalogItem(String(item.id))}>Archive</button>}</article>)}</div>
        {selected.canManageProfile && <form className="health-catalog-form" onSubmit={(event) => void addCatalogItem(event)}>
          <h3>{module === 'camps' ? 'Add a health camp' : module === 'jobs' ? 'Post a health job' : 'Publish a health notice'}</h3>
          {module === 'camps' ? <>
            <label>Camp name<input required maxLength={160} value={catalogForm.name} onChange={(event) => setCatalogForm((current) => ({ ...current, name: event.target.value }))}/></label>
            <label>Description<textarea required maxLength={2000} value={catalogForm.description} onChange={(event) => setCatalogForm((current) => ({ ...current, description: event.target.value }))}/></label>
            <label>Date and time<input type="datetime-local" required value={catalogForm.date} onChange={(event) => setCatalogForm((current) => ({ ...current, date: event.target.value }))}/></label>
            <label>Location<input maxLength={160} value={catalogForm.locationId} onChange={(event) => setCatalogForm((current) => ({ ...current, locationId: event.target.value }))}/></label>
            <label>Services offered<input maxLength={500} placeholder="Screening, vaccination" value={catalogForm.servicesOffered} onChange={(event) => setCatalogForm((current) => ({ ...current, servicesOffered: event.target.value }))}/></label>
            <label>Registration link<input type="url" value={catalogForm.registrationUrl} onChange={(event) => setCatalogForm((current) => ({ ...current, registrationUrl: event.target.value }))}/></label>
            <label className="auth-consent"><input type="checkbox" checked={campFree} onChange={(event) => setCampFree(event.target.checked)}/><span>Free camp</span></label>
            <label className="auth-consent"><input type="checkbox" checked={campRegistration} onChange={(event) => setCampRegistration(event.target.checked)}/><span>Registration required</span></label>
          </> : module === 'jobs' ? <>
            <label>Job title<input required maxLength={160} value={catalogForm.title} onChange={(event) => setCatalogForm((current) => ({ ...current, title: event.target.value }))}/></label>
            <label>Employment type<input required maxLength={80} placeholder="Full time, contract" value={catalogForm.type} onChange={(event) => setCatalogForm((current) => ({ ...current, type: event.target.value }))}/></label>
            <label>Description and requirements<textarea required maxLength={3000} value={catalogForm.description} onChange={(event) => setCatalogForm((current) => ({ ...current, description: event.target.value }))}/></label>
            <label>Location<input maxLength={160} value={catalogForm.locationId} onChange={(event) => setCatalogForm((current) => ({ ...current, locationId: event.target.value }))}/></label>
            <label>Salary range<input maxLength={120} value={catalogForm.salaryRange} onChange={(event) => setCatalogForm((current) => ({ ...current, salaryRange: event.target.value }))}/></label>
            <label>Application deadline<input type="date" value={catalogForm.deadline} onChange={(event) => setCatalogForm((current) => ({ ...current, deadline: event.target.value }))}/></label>
            <label>How to apply<input maxLength={500} value={catalogForm.applyMethod} onChange={(event) => setCatalogForm((current) => ({ ...current, applyMethod: event.target.value }))}/></label>
            <label>Contact email<input type="email" value={catalogForm.contactEmail} onChange={(event) => setCatalogForm((current) => ({ ...current, contactEmail: event.target.value }))}/></label>
          </> : <>
            <label>Notice title<input required maxLength={160} value={catalogForm.title} onChange={(event) => setCatalogForm((current) => ({ ...current, title: event.target.value }))}/></label>
            <label>Notice type<input required maxLength={80} placeholder="Service update, safety" value={catalogForm.type} onChange={(event) => setCatalogForm((current) => ({ ...current, type: event.target.value }))}/></label>
            <label>Severity<Picker label="Notice severity" value={catalogForm.severity ?? 'information'} options={[{ value: 'information', label: 'Information' }, { value: 'moderate', label: 'Moderate' }, { value: 'urgent', label: 'Urgent' }, { value: 'critical', label: 'Critical' }]} onChange={(value) => setCatalogForm((current) => ({ ...current, severity: value ?? 'information' }))}/></label>
            <label>Description<textarea required maxLength={2000} value={catalogForm.description} onChange={(event) => setCatalogForm((current) => ({ ...current, description: event.target.value }))}/></label>
            <label>Affected area<input maxLength={160} value={catalogForm.area} onChange={(event) => setCatalogForm((current) => ({ ...current, area: event.target.value }))}/></label>
            <label>Expiry date<input type="date" value={catalogForm.expiresAt} onChange={(event) => setCatalogForm((current) => ({ ...current, expiresAt: event.target.value }))}/></label>
          </>}
          <button className="auth-primary" type="submit">Save {module === 'camps' ? 'camp' : module === 'jobs' ? 'job' : 'notice'}</button>
        </form>}
      </section>}
      {selected && module === 'partners' && <section className="health-admin-module" aria-labelledby="health-partners-title">
        <header><div><p>{selected.name}</p><h2 id="health-partners-title">Referral partners</h2></div></header>
        <p>Publish trusted referral destinations. People who follow a link leave BidhaaLink for the partner website; do not add patient or medical details here.</p>
        {catalogLoading && <p role="status">Loading partners…</p>}
        {!catalogLoading && catalogItems.length === 0 && <div className="health-admin-empty"><p>No active referral partners.</p></div>}
        <div className="health-catalog-list">{catalogItems.map((item) => <article key={String(item.id)}><div><h3>{String(item.title ?? 'Referral partner')}</h3><p>{String(item.description ?? '')}</p><a href={String(item.url)} target="_blank" rel="noreferrer">Open partner website</a></div>{selected.canManageProfile && <button type="button" onClick={() => void archiveCatalogItem(String(item.id))}>Remove partner</button>}</article>)}</div>
        {selected.canManageProfile && <form className="health-catalog-form" onSubmit={(event) => void addCatalogItem(event)}><h3>Add a referral partner</h3><label>Partner name<input required maxLength={160} value={catalogForm.title} onChange={(event) => setCatalogForm((current) => ({ ...current, title: event.target.value }))}/></label><label>Secure partner URL<input type="url" required placeholder="https://example.org/referrals" value={catalogForm.url} onChange={(event) => setCatalogForm((current) => ({ ...current, url: event.target.value }))}/></label><label>Description<textarea maxLength={1000} value={catalogForm.description} onChange={(event) => setCatalogForm((current) => ({ ...current, description: event.target.value }))}/></label><button className="auth-primary" type="submit">Save referral partner</button></form>}
      </section>}
      {selected && module === 'assets' && <section className="health-admin-module" aria-labelledby="health-assets-title">
        <header><div><p>{selected.name}</p><h2 id="health-assets-title">Facility assets</h2></div></header>
        <p>This inventory is private to authorized facility staff. Track equipment condition and service dates; do not add patient details.</p>
        {catalogLoading && <p role="status">Loading assets…</p>}
        {!catalogLoading && catalogItems.length === 0 && <div className="health-admin-empty"><p>No active assets are recorded.</p></div>}
        <div className="health-catalog-list">{catalogItems.map((item) => <article key={String(item.id)}><div><h3>{String(item.name)}</h3><p>{String(item.category)}{typeof item.assetTag === 'string' ? ` · ${item.assetTag}` : ''} · {String(item.condition).replaceAll('_', ' ')}</p>{typeof item.location === 'string' && <p>{item.location}</p>}{typeof item.lastServicedAt === 'string' && <p>Last serviced {new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium' }).format(new Date(item.lastServicedAt))}</p>}{typeof item.maintenanceDue === 'string' && <p>Maintenance due {new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium' }).format(new Date(item.maintenanceDue))}</p>}</div>{selected.canManageProfile && <button type="button" onClick={() => void archiveCatalogItem(String(item.id))}>Mark disposed</button>}</article>)}</div>
        {selected.canManageProfile && <form className="health-catalog-form" onSubmit={(event) => void addCatalogItem(event)}><h3>Record an asset</h3><label>Asset name<input required maxLength={160} value={catalogForm.name} onChange={(event) => setCatalogForm((current) => ({ ...current, name: event.target.value }))}/></label><label>Category<input required maxLength={80} placeholder="Imaging, laboratory, ambulance" value={catalogForm.category} onChange={(event) => setCatalogForm((current) => ({ ...current, category: event.target.value }))}/></label><label>Asset tag<input maxLength={100} value={catalogForm.assetTag} onChange={(event) => setCatalogForm((current) => ({ ...current, assetTag: event.target.value }))}/></label><label>Condition<Picker label="Asset condition" value={catalogForm.condition ?? 'operational'} options={[{ value: 'operational', label: 'Operational' }, { value: 'needs_service', label: 'Needs service' }, { value: 'out_of_service', label: 'Out of service' }]} onChange={(value) => setCatalogForm((current) => ({ ...current, condition: value ?? 'operational' }))}/></label><label>Location<input maxLength={160} value={catalogForm.locationId} onChange={(event) => setCatalogForm((current) => ({ ...current, locationId: event.target.value }))}/></label><label>Last serviced<input type="date" value={catalogForm.lastServicedAt} onChange={(event) => setCatalogForm((current) => ({ ...current, lastServicedAt: event.target.value }))}/></label><label>Maintenance due<input type="date" value={catalogForm.maintenanceDue} onChange={(event) => setCatalogForm((current) => ({ ...current, maintenanceDue: event.target.value }))}/></label><button className="auth-primary" type="submit">Save asset</button></form>}
      </section>}
      {selected && module === 'appointments' && <section className="health-admin-module" aria-labelledby="health-appointments-title"><header><div><p>{selected.name}</p><h2 id="health-appointments-title">{copy.appointments}</h2></div></header>
        {!selected.canViewAppointments && <p role="alert">{copy.accessDenied}</p>}
        {selected.canViewAppointments && loadingRequests && <p role="status">{copy.loadingRequests}</p>}
        {selected.canViewAppointments && !loadingRequests && !error && requests.length === 0 && <div className="health-admin-empty"><p>{copy.empty}</p></div>}
        {selected.canViewAppointments && <div className="health-appointment-list">{requests.map((item) => <article key={item.id} className="health-appointment-card"><header><h3>{item.requestType === 'referral' ? 'Referral' : 'Appointment'} · {item.department}</h3><span>{item.status.replaceAll('_', ' ')}</span></header>{item.requestType === 'referral' && item.referralSource && <p>Referral source: {item.referralSource}</p>}{item.personalDataDeletedAt ? <p>{copy.requestExpired}</p> : <><p><strong>{item.name}</strong>{item.phone && <> · <a href={`tel:${item.phone}`}>{item.phone}</a></>}</p>{item.reason && <p>Requester note: {item.reason}</p>}</>}<p>Preferred: {new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(item.preferredAt))}</p><p>Requested: {new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium' }).format(new Date(item.requestedAt))}</p>{selected.canManageAppointments && <footer>{item.status === 'new' || item.status === 'rescheduled' ? <><button type="button" onClick={() => void updateStatus(item, 'confirmed')}>Confirm</button><button type="button" onClick={() => { setRescheduling(item.id); setRescheduleTime(''); }}>Reschedule</button><button type="button" onClick={() => void updateStatus(item, 'declined')}>Decline</button></> : item.status === 'confirmed' ? <><button type="button" onClick={() => { setRescheduling(item.id); setRescheduleTime(''); }}>Reschedule</button><button type="button" onClick={() => void updateStatus(item, 'completed')}>Mark completed</button></> : null}</footer>}{rescheduling === item.id && selected.canManageAppointments && <div className="health-reschedule-form"><label>New preferred date and time<input type="datetime-local" required value={rescheduleTime} onChange={(event) => setRescheduleTime(event.target.value)} /></label><button type="button" disabled={!rescheduleTime} onClick={() => void updateStatus(item, 'rescheduled', rescheduleTime)}>Save new time</button><button type="button" onClick={() => setRescheduling('')}>Cancel</button></div>}</article>)}</div>}
      </section>}
    </>}
    {error && <p role="alert" className="auth-message">{error}</p>}{notice && <p role="status">{notice}</p>}
  </section>;
}
