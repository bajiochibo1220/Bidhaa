'use client';

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import Picker, { type PickerOption } from '../Picker';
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
  const [format, setFormat] = useState('text');
  const [title, setTitle] = useState('');
  const [privacy, setPrivacy] = useState('public');
  const [allowComments, setAllowComments] = useState(true);
  const [allowShares, setAllowShares] = useState(true);
  const [allowSaves, setAllowSaves] = useState(true);
  const [mediaUrls, setMediaUrls] = useState<readonly string[]>([]);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem('bidhaalink-post-draft');
    if (!saved) return;
    try {
      const draft = JSON.parse(saved) as { body?: string; format?: string; title?: string; mediaUrls?: string[] };
      const restoredMedia = Array.isArray(draft.mediaUrls) ? draft.mediaUrls.slice(0, MAX_IMAGES) : [];
      setBody(draft.body ?? '');
      setTitle(draft.title ?? '');
      setMediaUrls(restoredMedia);
      setFormat(restoredMedia.length ? draft.format === 'video' ? 'video' : 'photo' : 'text');
    } catch { window.localStorage.removeItem('bidhaalink-post-draft'); }
  }, []);

  useEffect(() => {
    if (body || title || mediaUrls.length) window.localStorage.setItem('bidhaalink-post-draft', JSON.stringify({ body, format, title, mediaUrls }));
  }, [body, format, title, mediaUrls]);

  async function uploadFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = '';
    if (!files.length) return;
    setStatus(''); setUploading(true);
    try {
      const firstIsVideo = files[0]?.type.startsWith('video/') ?? false;
      if (files.some((file) => file.type.startsWith('video/') !== firstIsVideo)) throw new Error('Add photos or a video, not both in one post.');
      const isVideo = firstIsVideo;
      if (isVideo && (files.length !== 1 || mediaUrls.length > 0)) throw new Error('Add one video per post.');
      if (format === 'video' && !isVideo) throw new Error('Remove the video before adding photos.');
      if (format === 'photo' && isVideo) throw new Error('Remove the photos before adding a video.');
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
      setFormat(isVideo ? 'video' : 'photo');
      setStatus(`${uploaded.length} ${isVideo ? 'video' : uploaded.length === 1 ? 'image' : 'images'} attached.`);
    } catch (error) { setStatus(error instanceof Error ? error.message : 'Media could not be uploaded.'); }
    finally { setUploading(false); setUploadProgress(''); }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setStatus('');
    try {
      const response = await fetch('/api/feed/posts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ body, title, format, mediaUrls, privacy, allowComments, allowShares, allowSaves }) });
      const payload = await response.json() as { error?: string };
      if (response.status === 401) { window.location.assign('/login?next=%2Fcreate'); return; }
      if (!response.ok) throw new Error(payload.error ?? 'Post could not be published.');
      window.localStorage.removeItem('bidhaalink-post-draft'); window.location.assign('/');
    } catch (error) { setStatus(error instanceof Error ? error.message : 'Post could not be published.'); }
    finally { setBusy(false); }
  }

  function removeMedia(url: string) {
    const remaining = mediaUrls.filter((item) => item !== url);
    setMediaUrls(remaining);
    if (!remaining.length) setFormat('text');
  }

  return <section className="composer-page" aria-labelledby="composer-title">
    <header><p className="eyebrow">Share with your community</p><h1 id="composer-title">Create a post</h1></header>
    <form className="composer-form" onSubmit={(event) => void submit(event)}>
      <label>What would you like to share?<textarea value={body} onChange={(event) => setBody(event.target.value)} maxLength={5000} required={mediaUrls.length === 0} placeholder="Write a caption or share something useful" /></label>
      <label>Title <span className="auth-optional">optional</span><input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={180} /></label>
      <label>Privacy<Picker label="Privacy" value={privacy} options={[{ value: 'public', label: 'Public' }, { value: 'followers', label: 'Followers' }, { value: 'friends', label: 'Friends' }, { value: 'private', label: 'Only me' }]} onChange={(value) => setPrivacy(value ?? 'public')}/></label>
      <fieldset className="composer-interactions"><legend>Interactions</legend><label><input type="checkbox" checked={allowComments} onChange={(event) => setAllowComments(event.target.checked)} />Allow comments</label><label><input type="checkbox" checked={allowShares} onChange={(event) => setAllowShares(event.target.checked)} />Allow shares</label><label><input type="checkbox" checked={allowSaves} onChange={(event) => setAllowSaves(event.target.checked)} />Allow saves</label></fieldset>
      <div className="composer-upload"><label htmlFor="post-media">Add photos or a video<input id="post-media" ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm" multiple onChange={(event) => void uploadFiles(event)} disabled={uploading || busy}/></label><small>Photos: up to 10 JPEG, PNG or WebP images, 10 MB each. Video: one MP4 or WebM, up to 50 MB and 90 seconds.</small>{uploadProgress && <p role="status">{uploadProgress}</p>}{mediaUrls.length > 0 && <ul aria-label="Attached media">{mediaUrls.map((url, index) => <li key={url}><span>Media {index + 1} attached</span><button type="button" onClick={() => removeMedia(url)} aria-label={`Remove media ${index + 1}`}>Remove</button></li>)}</ul>}</div>
      {status && <p role={status.includes('attached') ? 'status' : 'alert'} className="auth-message">{status}</p>}
      <div className="composer-actions"><button type="submit" disabled={busy || uploading}>{busy ? 'Publishing…' : 'Publish to the feed'}</button><a href="/">Cancel</a></div>
    </form>
  </section>;
}
