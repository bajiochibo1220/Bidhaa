'use client';

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import Picker, { type PickerOption } from '../Picker';
import { DEFAULT_CATEGORIES } from '../../../../packages/shared-kernel/src/category-registry/index.ts';

const categories = [...DEFAULT_CATEGORIES].sort((a, b) => a.name.localeCompare(b.name));
const categoryOptions: readonly PickerOption[] = categories.map(({ slug, name }) => ({ value: slug, label: name }));
const formatOptions: readonly PickerOption[] = [{ value: 'text', label: 'Text post' }, { value: 'photo', label: 'Photo' }, { value: 'video', label: 'Video' }, { value: 'article', label: 'Article' }];
const MAX_IMAGES = 10;
const MAX_VIDEO_BYTES = 50 * 1024 * 1024;

async function compressImage(file: File): Promise<File> {
  if (!('createImageBitmap' in window) || file.size < 700 * 1024) return file;
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 1920 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext('2d');
    if (!context) return file;
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.82));
    return blob ? new File([blob], file.name.replace(/\.[^.]+$/u, '.jpg'), { type: 'image/jpeg', lastModified: file.lastModified }) : file;
  } finally { bitmap.close(); }
}

function videoDuration(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.onloadedmetadata = () => { URL.revokeObjectURL(url); resolve(video.duration); };
    video.onerror = () => { URL.revokeObjectURL(url); reject(new Error('This video could not be opened.')); };
    video.src = url;
  });
}

export default function CreatePostPage() {
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('health');
  const [format, setFormat] = useState('text');
  const [title, setTitle] = useState('');
  const [cardType, setCardType] = useState('user-post');
  const [price, setPrice] = useState('');
  const [eventAt, setEventAt] = useState('');
  const [locationLabel, setLocationLabel] = useState('');
  const [privacy, setPrivacy] = useState('public');
  const [allowComments, setAllowComments] = useState(true);
  const [allowShares, setAllowShares] = useState(true);
  const [allowSaves, setAllowSaves] = useState(true);
  const [mediaUrls, setMediaUrls] = useState<readonly string[]>([]);
  const [publishMode, setPublishMode] = useState('publish');
  const [scheduledFor, setScheduledFor] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem('bidhaalink-post-draft');
    if (!saved) return;
    try {
      const draft = JSON.parse(saved) as { body?: string; category?: string; format?: string; title?: string; cardType?: string; price?: string; eventAt?: string; locationLabel?: string; mediaUrls?: string[] };
      setBody(draft.body ?? ''); setCategory(draft.category ?? 'health'); setFormat(draft.format ?? 'text'); setTitle(draft.title ?? ''); setCardType(draft.cardType ?? 'user-post'); setPrice(draft.price ?? ''); setEventAt(draft.eventAt ?? ''); setLocationLabel(draft.locationLabel ?? ''); setMediaUrls(Array.isArray(draft.mediaUrls) ? draft.mediaUrls.slice(0, MAX_IMAGES) : []);
    } catch { window.localStorage.removeItem('bidhaalink-post-draft'); }
  }, []);

  useEffect(() => {
    if (body || title || mediaUrls.length || price || eventAt || locationLabel) window.localStorage.setItem('bidhaalink-post-draft', JSON.stringify({ body, category, format, title, cardType, price, eventAt, locationLabel, mediaUrls }));
  }, [body, category, format, title, cardType, price, eventAt, locationLabel, mediaUrls]);

  async function uploadFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = '';
    if (!files.length) return;
    setStatus(''); setUploading(true);
    try {
      const isVideo = format === 'video';
      if (format === 'text') throw new Error('Choose a photo, video or article post type first.');
      if (isVideo && (files.length !== 1 || mediaUrls.length > 0)) throw new Error('Add one video per post.');
      if (!isVideo && mediaUrls.length + files.length > MAX_IMAGES) throw new Error('You can add up to 10 images to a post.');
      const uploaded: string[] = [];
      for (let index = 0; index < files.length; index += 1) {
        const selectedFile = files[index];
        if (!selectedFile) continue;
        let file: File = selectedFile;
        if (isVideo) {
          if (!['video/mp4', 'video/webm'].includes(file.type) || file.size > MAX_VIDEO_BYTES) throw new Error('Choose an MP4 or WebM video up to 50 MB.');
          if (await videoDuration(file) > 90) throw new Error('Videos must be 90 seconds or shorter.');
        } else {
          if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new Error('Choose a JPEG, PNG or WebP image.');
          file = await compressImage(file);
          if (file.size > 10 * 1024 * 1024) throw new Error('Each image must be 10 MB or smaller after compression.');
        }
        setUploadProgress(`Uploading ${index + 1} of ${files.length}…`);
        const signResponse = await fetch('/api/feed/media/sign', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ contentType: file.type, size: file.size }) });
        const signed = await signResponse.json() as { uploadUrl?: string; apiKey?: string; signature?: string; resourceType?: 'image' | 'video'; publicId?: string; parameters?: Record<string, string>; error?: string };
        if (signResponse.status === 401) { window.location.assign('/login?next=%2Fcreate'); return; }
        if (!signResponse.ok || !signed.uploadUrl || !signed.apiKey || !signed.signature || !signed.resourceType || !signed.publicId || !signed.parameters) throw new Error(signed.error ?? 'Media upload could not be prepared.');
        const formData = new FormData(); formData.append('file', file); formData.append('api_key', signed.apiKey); formData.append('signature', signed.signature);
        for (const [key, value] of Object.entries(signed.parameters)) formData.append(key, value);
        const cloudResponse = await fetch(signed.uploadUrl, { method: 'POST', body: formData });
        if (!cloudResponse.ok) throw new Error('Media could not be uploaded. Please check your connection and retry.');
        const cloudAsset = await cloudResponse.json() as { public_id?: string };
        if (cloudAsset.public_id !== signed.publicId) throw new Error('The uploaded file could not be verified.');
        const confirmResponse = await fetch('/api/feed/media/confirm', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ publicId: signed.publicId, resourceType: signed.resourceType }) });
        const confirmed = await confirmResponse.json() as { mediaUrl?: string; error?: string };
        if (!confirmResponse.ok || !confirmed.mediaUrl) throw new Error(confirmed.error ?? 'The uploaded file could not be verified.');
        uploaded.push(confirmed.mediaUrl);
      }
      setMediaUrls((current) => [...current, ...uploaded]);
      setStatus(`${uploaded.length} ${isVideo ? 'video' : uploaded.length === 1 ? 'image' : 'images'} attached.`);
    } catch (error) { setStatus(error instanceof Error ? error.message : 'Media could not be uploaded.'); }
    finally { setUploading(false); setUploadProgress(''); }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setStatus('');
    try {
      const response = await fetch('/api/feed/posts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ body, title, category, cardType, format, mediaUrls, privacy, allowComments, allowShares, allowSaves, ...(price ? { price } : {}), ...(eventAt ? { eventAt } : {}), ...(locationLabel.trim() ? { locationLabel: locationLabel.trim() } : {}), publish: publishMode, ...(publishMode === 'schedule' ? { scheduledAt: new Date(scheduledFor).toISOString() } : {}) }) });
      const payload = await response.json() as { error?: string; event?: string };
      if (response.status === 401) { window.location.assign('/login?next=%2Fcreate'); return; }
      if (!response.ok) throw new Error(payload.error ?? 'Post could not be published.');
      if (publishMode === 'schedule') { setStatus('Post scheduled. It will appear in the feed at the selected time.'); return; }
      window.localStorage.removeItem('bidhaalink-post-draft'); window.location.assign('/');
    } catch (error) { setStatus(error instanceof Error ? error.message : 'Post could not be published.'); }
    finally { setBusy(false); }
  }

  const accept = format === 'video' ? 'video/mp4,video/webm' : 'image/jpeg,image/png,image/webp';
  return <section className="composer-page" aria-labelledby="composer-title">
    <header><p className="eyebrow">Share with your community</p><h1 id="composer-title">Create a post</h1></header>
    <form className="composer-form" onSubmit={(event) => void submit(event)}>
      <label>What would you like to share?<textarea value={body} onChange={(event) => setBody(event.target.value)} maxLength={5000} required placeholder="Share something useful with your community" /></label>
      <label>Title <span className="auth-optional">optional</span><input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={180} /></label>
      <div className="composer-picker-row"><label>Category<Picker label="Category" value={category} options={categoryOptions} onChange={setCategory}/></label><label>Post format<Picker label="Post format" value={format} options={formatOptions} onChange={(value) => { setFormat(value); if (value === 'text') setMediaUrls([]); }}/></label></div>
      <label>Post type<Picker label="Post type" value={cardType} options={[{ value: 'user-post', label: 'Community post' }, { value: 'product', label: 'Product listing' }, { value: 'service', label: 'Service' }, { value: 'job', label: 'Job' }, { value: 'event', label: 'Event' }, { value: 'article', label: 'Article' }]} onChange={setCardType}/></label>
      {(cardType === 'product' || cardType === 'service') && <label>Price in KSh <span className="auth-optional">{cardType === 'service' ? 'optional' : 'required'}</span><input type="number" min="0" max="10000000000" inputMode="decimal" value={price} onChange={(event) => setPrice(event.target.value)} required={cardType === 'product'} /></label>}
      {cardType === 'event' && <label>Event date and time<input type="datetime-local" required value={eventAt} onChange={(event) => setEventAt(event.target.value)} /></label>}
      <label>Location <span className="auth-optional">optional</span><input value={locationLabel} onChange={(event) => setLocationLabel(event.target.value)} maxLength={120} placeholder="Town or county" /></label>
      <label>Privacy<Picker label="Privacy" value={privacy} options={[{ value: 'public', label: 'Public' }, { value: 'followers', label: 'Followers' }, { value: 'friends', label: 'Friends' }, { value: 'private', label: 'Only me' }]} onChange={(value) => setPrivacy(value ?? 'public')}/></label>
      <fieldset className="composer-interactions"><legend>Interactions</legend><label><input type="checkbox" checked={allowComments} onChange={(event) => setAllowComments(event.target.checked)} />Allow comments</label><label><input type="checkbox" checked={allowShares} onChange={(event) => setAllowShares(event.target.checked)} />Allow shares</label><label><input type="checkbox" checked={allowSaves} onChange={(event) => setAllowSaves(event.target.checked)} />Allow saves</label></fieldset>
      {format !== 'text' && <div className="composer-upload"><label htmlFor="post-media">Add {format === 'video' ? 'a video' : 'photos'}<input id="post-media" ref={fileRef} type="file" accept={accept} multiple={format !== 'video'} onChange={(event) => void uploadFiles(event)} disabled={uploading || busy}/></label><small>{format === 'video' ? 'One MP4 or WebM video · up to 50 MB · 90 seconds maximum.' : 'Up to 10 JPEG, PNG or WebP images · up to 10 MB each after compression.'}</small>{uploadProgress && <p role="status">{uploadProgress}</p>}{mediaUrls.length > 0 && <ul aria-label="Attached media">{mediaUrls.map((url, index) => <li key={url}><span>Media {index + 1} attached</span><button type="button" onClick={() => setMediaUrls((current) => current.filter((item) => item !== url))} aria-label={`Remove media ${index + 1}`}>Remove</button></li>)}</ul>}</div>}
      <label>Publish timing<Picker label="Publish timing" value={publishMode} options={[{ value: 'publish', label: 'Publish now' }, { value: 'schedule', label: 'Schedule for later' }]} onChange={(value) => setPublishMode(value ?? 'publish')}/></label>
      {publishMode === 'schedule' && <label>Publish date and time<input type="datetime-local" required value={scheduledFor} onChange={(event) => setScheduledFor(event.target.value)} /></label>}
      {status && <p role={status.includes('attached') || status.includes('scheduled') ? 'status' : 'alert'} className="auth-message">{status}</p>}
      <div className="composer-actions"><button type="submit" disabled={busy || uploading}>{busy ? (publishMode === 'schedule' ? 'Scheduling…' : 'Publishing…') : (publishMode === 'schedule' ? 'Schedule post' : 'Publish to the feed')}</button><a href="/">Cancel</a></div>
    </form>
  </section>;
}
