'use client';

import { useState, type ChangeEvent } from 'react';

async function compressImage(file: File): Promise<File> {
  if (!('createImageBitmap' in window) || file.size < 300 * 1024) return file;
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 1920 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas'); canvas.width = Math.max(1, Math.round(bitmap.width * scale)); canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext('2d'); if (!context) return file;
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.82));
    return blob ? new File([blob], file.name.replace(/\.[^.]+$/u, '.jpg'), { type: 'image/jpeg', lastModified: file.lastModified }) : file;
  } finally { bitmap.close(); }
}

export default function FeedMediaUpload({ format, mediaUrls, onChange, onBusyChange, nextPath }: {
  readonly format: 'photo' | 'video'; readonly mediaUrls: readonly string[]; readonly onChange: (urls: readonly string[]) => void; readonly onBusyChange: (busy: boolean) => void; readonly nextPath: string;
}) {
  const [progress, setProgress] = useState('');
  const [message, setMessage] = useState('');
  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []); event.target.value = '';
    if (!files.length) return;
    if (format === 'video' && (files.length !== 1 || mediaUrls.length > 0)) { setMessage('Add one video per post.'); return; }
    if (format === 'photo' && mediaUrls.length + files.length > 10) { setMessage('You can add up to 10 images to a post.'); return; }
    onBusyChange(true); setMessage('');
    try {
      const uploaded: string[] = [];
      for (let index = 0; index < files.length; index += 1) {
        let file = files[index]; if (!file) continue;
        if (format === 'video') {
          if (!['video/mp4', 'video/webm'].includes(file.type) || file.size > 50 * 1024 * 1024) throw new Error('Choose an MP4 or WebM video up to 50 MB.');
          const videoFile: File = file;
          const duration = await new Promise<number>((resolve, reject) => { const url = URL.createObjectURL(videoFile); const video = document.createElement('video'); video.preload = 'metadata'; video.onloadedmetadata = () => { URL.revokeObjectURL(url); resolve(video.duration); }; video.onerror = () => { URL.revokeObjectURL(url); reject(new Error('This video could not be opened.')); }; video.src = url; });
          if (!Number.isFinite(duration) || duration <= 0 || duration > 90) throw new Error('Videos must be 90 seconds or shorter.');
        } else {
          if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new Error('Choose a JPEG, PNG or WebP image.');
          file = await compressImage(file);
          if (file.size > 10 * 1024 * 1024) throw new Error('Each image must be 10 MB or smaller after compression.');
        }
        setProgress(`Uploading ${index + 1} of ${files.length}…`);
        const signResponse = await fetch('/api/feed/media/sign', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ contentType: file.type, size: file.size }) });
        const signed = await signResponse.json() as { uploadUrl?: string; apiKey?: string; signature?: string; resourceType?: 'image' | 'video'; publicId?: string; parameters?: Record<string, string>; error?: string };
        if (signResponse.status === 401) { window.location.assign(`/login?next=${encodeURIComponent(nextPath)}`); return; }
        if (!signResponse.ok || !signed.uploadUrl || !signed.apiKey || !signed.signature || !signed.resourceType || !signed.publicId || !signed.parameters) throw new Error(signed.error ?? 'Media upload could not be prepared.');
        const data = new FormData(); data.append('file', file); data.append('api_key', signed.apiKey); data.append('signature', signed.signature);
        for (const [key, value] of Object.entries(signed.parameters)) data.append(key, value);
        const uploadResponse = await fetch(signed.uploadUrl, { method: 'POST', body: data });
        if (!uploadResponse.ok) throw new Error('Media could not be uploaded. Please check your connection and retry.');
        const uploadedAsset = await uploadResponse.json() as { public_id?: string };
        if (uploadedAsset.public_id !== signed.publicId) throw new Error('The uploaded file could not be verified.');
        const confirmResponse = await fetch('/api/feed/media/confirm', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ publicId: signed.publicId, resourceType: signed.resourceType }) });
        const confirmed = await confirmResponse.json() as { mediaUrl?: string; error?: string };
        if (!confirmResponse.ok || !confirmed.mediaUrl) throw new Error(confirmed.error ?? 'The uploaded file could not be verified.');
        uploaded.push(confirmed.mediaUrl);
      }
      onChange([...mediaUrls, ...uploaded]); setMessage(`${uploaded.length} ${format === 'video' ? 'video' : uploaded.length === 1 ? 'image' : 'images'} attached.`);
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Media could not be uploaded.'); }
    finally { onBusyChange(false); setProgress(''); }
  }
  return <div className="composer-upload"><label htmlFor={`media-${format}`}>Add {format === 'video' ? 'a video' : 'photos'}<input id={`media-${format}`} type="file" accept={format === 'video' ? 'video/mp4,video/webm' : 'image/jpeg,image/png,image/webp'} multiple={format === 'photo'} onChange={(event) => void upload(event)}/></label><small>{format === 'video' ? 'One MP4 or WebM video · up to 50 MB · 90 seconds maximum.' : 'Up to 10 JPEG, PNG or WebP images · 10 MB maximum each.'}</small>{progress && <p role="status">{progress}</p>}{message && <p role={message.endsWith('attached.') ? 'status' : 'alert'}>{message}</p>}<ul aria-label="Attached media">{mediaUrls.map((url, index) => <li key={url}><span>Media {index + 1} attached</span><button type="button" onClick={() => onChange(mediaUrls.filter((item) => item !== url))} aria-label={`Remove media ${index + 1}`}>Remove</button></li>)}</ul></div>;
}
