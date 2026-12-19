'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Picker, { type PickerOption } from '../../Picker';
import FeedMediaUpload from '../../FeedMediaUpload';

type BusinessApplication = { readonly id: string; readonly category: string; readonly status: string; readonly answers: unknown };
const contentTypes: readonly PickerOption[] = [
  { value: 'user_post', label: 'Business update' }, { value: 'product', label: 'Product' }, { value: 'service', label: 'Service' },
  { value: 'job', label: 'Job opening' }, { value: 'event', label: 'Event' }, { value: 'article', label: 'Article' },
];
const mediaOptions: readonly PickerOption[] = [{ value: 'none', label: 'Text only' }, { value: 'photo', label: 'Photos' }, { value: 'video', label: 'Video' }];
function businessName(application: BusinessApplication): string {
  return typeof application.answers === 'object' && application.answers !== null && 'businessName' in application.answers && typeof application.answers.businessName === 'string' ? application.answers.businessName : 'Approved business';
}

export default function BusinessComposerPage() {
  const [businesses, setBusinesses] = useState<readonly BusinessApplication[]>([]);
  const [businessId, setBusinessId] = useState('');
  const [contentType, setContentType] = useState('product');
  const [body, setBody] = useState('');
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [eventAt, setEventAt] = useState('');
  const [mediaFormat, setMediaFormat] = useState('photo');
  const [mediaUrls, setMediaUrls] = useState<readonly string[]>([]);
  const [publishMode, setPublishMode] = useState('publish');
  const [scheduledFor, setScheduledFor] = useState('');
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/business-applications', { cache: 'no-store' }).then(async (response) => {
      if (response.status === 401) { window.location.assign('/login?next=%2Fcreate%2Fbusiness'); return []; }
      const payload = await response.json() as { applications?: BusinessApplication[]; error?: string };
      if (!response.ok) throw new Error(payload.error ?? 'Business workspaces could not be loaded.');
      return payload.applications ?? [];
    }).then((applications) => {
      const approved = applications.filter((item) => item.status === 'approved');
      if (active) { setBusinesses(approved); setBusinessId(approved[0]?.id ?? ''); }
    }).catch((error) => { if (active) setStatus(error instanceof Error ? error.message : 'Business workspaces could not be loaded.'); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setStatus('');
    const business = businesses.find((item) => item.id === businessId);
    if (!business) { setStatus('Choose an approved business workspace to publish.'); setBusy(false); return; }
    try {
      const response = await fetch('/api/feed/posts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ businessId, cardType: contentType, category: business.category, body, title, format: mediaFormat === 'none' ? 'text' : mediaFormat, mediaUrls, publish: publishMode, ...(publishMode === 'schedule' ? { scheduledAt: new Date(scheduledFor).toISOString() } : {}), ...(contentType === 'product' && price ? { price: Number(price) } : {}), ...(contentType === 'event' && eventAt ? { eventAt: new Date(eventAt).toISOString() } : {}) }) });
      const payload = await response.json() as { error?: string };
      if (response.status === 401) { window.location.assign('/login?next=%2Fcreate%2Fbusiness'); return; }
      if (!response.ok) throw new Error(payload.error ?? 'Business post could not be published.');
      setStatus(publishMode === 'schedule' ? 'Business post scheduled for the selected time.' : 'Published to your business category feed.'); setBody(''); setTitle(''); setPrice(''); setEventAt(''); setMediaUrls([]); setScheduledFor('');
    } catch (error) { setStatus(error instanceof Error ? error.message : 'Business post could not be published.'); }
    finally { setBusy(false); }
  }

  return <section className="composer-page" aria-labelledby="business-composer-title">
    <header><p className="eyebrow">Business dashboard</p><h1 id="business-composer-title">Create business content</h1></header>
    {loading && <p role="status">Loading approved business workspaces…</p>}
    {!loading && businesses.length === 0 && <div className="health-admin-empty"><h2>No approved business workspace</h2><p>Business posts are available after your business application is approved.</p><a href="/business/register">Register a business</a></div>}
    {businesses.length > 0 && <form className="composer-form" onSubmit={(event) => void submit(event)}>
      <label>Business workspace<Picker label="Business workspace" value={businessId} options={businesses.map((item) => ({ value: item.id, label: `${businessName(item)} · ${item.category}` }))} onChange={(value) => setBusinessId(value ?? '')}/></label>
      <label>Content type<Picker label="Business content type" value={contentType} options={contentTypes} onChange={(value) => setContentType(value ?? 'product')}/></label>
      <label>Media<Picker label="Post media type" value={mediaFormat} options={mediaOptions} onChange={(value) => { setMediaFormat(value ?? 'none'); setMediaUrls([]); }}/></label>
      {(mediaFormat === 'photo' || mediaFormat === 'video') && <FeedMediaUpload format={mediaFormat} mediaUrls={mediaUrls} onChange={setMediaUrls} onBusyChange={setUploading} nextPath="/create/business"/>}
      <label>{contentType === 'product' ? 'Product name' : contentType === 'job' ? 'Job title' : contentType === 'event' ? 'Event name' : contentType === 'service' ? 'Service name' : contentType === 'article' ? 'Article title' : 'Title'}<input required maxLength={180} value={title} onChange={(event) => setTitle(event.target.value)}/></label>
      <label>Description<textarea required maxLength={5000} value={body} onChange={(event) => setBody(event.target.value)}/></label>
      {contentType === 'product' && <label>Price in KSh<input type="number" min="0" max="10000000000" step="0.01" inputMode="decimal" required value={price} onChange={(event) => setPrice(event.target.value)}/></label>}
      {contentType === 'event' && <label>Event date and time<input type="datetime-local" required value={eventAt} onChange={(event) => setEventAt(event.target.value)}/></label>}
      <label>Publish timing<Picker label="Publish timing" value={publishMode} options={[{ value: 'publish', label: 'Publish now' }, { value: 'schedule', label: 'Schedule for later' }]} onChange={(value) => setPublishMode(value ?? 'publish')}/></label>
      {publishMode === 'schedule' && <label>Publish date and time<input type="datetime-local" required value={scheduledFor} onChange={(event) => setScheduledFor(event.target.value)} /></label>}
      {status && <p role={status.includes('Published') || status.includes('scheduled') ? 'status' : 'alert'}>{status}</p>}
      <div className="composer-actions"><button type="submit" disabled={busy || uploading}>{busy ? (publishMode === 'schedule' ? 'Scheduling…' : 'Publishing…') : (publishMode === 'schedule' ? 'Schedule post' : 'Publish to the feed')}</button><a href="/">Cancel</a></div>
    </form>}
    {status && businesses.length === 0 && <p role="alert">{status}</p>}
  </section>;
}
