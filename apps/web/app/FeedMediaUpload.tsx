'use client';

import { useState, type ChangeEvent } from 'react';
import { SOCIAL_MEDIA_LIMITS } from '../../../domains/social-platform/src/media/index.ts';

async function compressImage(file: File): Promise<File> {
  if (!('createImageBitmap' in window) || file.size < 300 * 1024) return file;
  let bitmap: ImageBitmap;
  try { bitmap = await createImageBitmap(file); } catch { return file; }
  try {
    const scale = Math.min(1, 1920 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas'); canvas.width = Math.max(1, Math.round(bitmap.width * scale)); canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext('2d'); if (!context) return file;
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.82));
    return blob ? new File([blob], file.name.replace(/\.[^.]+$/u, '.jpg'), { type: 'image/jpeg', lastModified: file.lastModified }) : file;
  } finally { bitmap.close(); }
}

export default function FeedMediaUpload({ format, mediaUrls, onChange, onBusyChange, nextPath, purpose = 'post', maxFiles }: {
  readonly format: 'photo' | 'video'; readonly mediaUrls: readonly string[]; readonly onChange: (urls: readonly string[]) => void; readonly onBusyChange: (busy: boolean) => void; readonly nextPath: string; readonly purpose?: 'post' | 'comment'; readonly maxFiles?: number;
}) {
  const [progress, setProgress] = useState('');
  const [message, setMessage] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileLimit = maxFiles ?? (format === 'video' ? 1 : 10);
  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []); event.target.value = '';
    if (!files.length || uploading) return;
    if (format === 'video' && (files.length !== 1 || mediaUrls.length > 0)) { setMessage('Add one video per post.'); return; }
    if (format === 'photo' && mediaUrls.length + files.length > fileLimit) { setMessage(`You can attach up to ${fileLimit} ${purpose === 'comment' ? 'images or GIFs' : 'images to a post'}.`); return; }
    onBusyChange(true); setUploading(true); setMessage('');
    const uploaded: string[] = [];
    try {
      for (let index = 0; index < files.length; index += 1) {
        let file = files[index]; if (!file) continue;
        if (format === 'video') {
          if (!['video/mp4', 'video/webm', 'video/quicktime'].includes(file.type) || file.size > SOCIAL_MEDIA_LIMITS.videoBytes) throw new Error('Choose an MP4, WebM or MOV video up to 100 MB.');
          const videoFile: File = file;
          const duration = await new Promise<number>((resolve, reject) => { const url = URL.createObjectURL(videoFile); const video = document.createElement('video'); video.preload = 'metadata'; video.onloadedmetadata = () => { URL.revokeObjectURL(url); resolve(video.duration); }; video.onerror = () => { URL.revokeObjectURL(url); reject(new Error('This video could not be opened.')); }; video.src = url; });
          if (!Number.isFinite(duration) || duration <= 0 || duration > 90) throw new Error('Videos must be 90 seconds or shorter.');
        } else {
          const allowedImageTypes = purpose === 'comment' ? ['image/jpeg', 'image/png', 'image/webp', 'image/gif'] : ['image/jpeg', 'image/png', 'image/webp'];
          if (!allowedImageTypes.includes(file.type)) throw new Error(purpose === 'comment' ? 'Choose a JPEG, PNG, WebP or GIF image.' : 'Choose a JPEG, PNG or WebP image.');
          if (file.type !== 'image/gif') file = await compressImage(file);
          const maxBytes = purpose === 'comment' ? SOCIAL_MEDIA_LIMITS.commentImageBytes : SOCIAL_MEDIA_LIMITS.imageBytes;
          if (file.size > maxBytes) throw new Error(purpose === 'comment' ? 'Each comment image must be 5 MB or smaller.' : 'Each image must be 20 MB or smaller after compression.');
        }
        setProgress(`Uploading ${index + 1} of ${files.length}…`);
        const signResponse = await fetch('/api/feed/media/sign', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ contentType: file.type, size: file.size, ...(purpose === 'comment' ? { purpose } : {}) }) });
        const signed = await signResponse.json() as { uploadUrl?: string; apiKey?: string; signature?: string; resourceType?: 'image' | 'video'; publicId?: string; parameters?: Record<string, string>; error?: string };
        if (signResponse.status === 401) { window.location.assign(`/login?next=${encodeURIComponent(nextPath)}`); return; }
        if (!signResponse.ok || !signed.uploadUrl || !signed.apiKey || !signed.signature || !signed.resourceType || !signed.publicId || !signed.parameters) throw new Error(signed.error ?? 'Media upload could not be prepared.');
        const data = new FormData(); data.append('file', file); data.append('api_key', signed.apiKey); data.append('signature', signed.signature);
        for (const [key, value] of Object.entries(signed.parameters)) data.append(key, value);
        const uploadResponse = await fetch(signed.uploadUrl, { method: 'POST', body: data });
        if (!uploadResponse.ok) {
          const failure = await uploadResponse.json().catch(() => null) as { error?: { message?: unknown } } | null;
          const providerMessage = typeof failure?.error?.message === 'string' ? failure.error.message.slice(0, 220) : '';
          throw new Error(providerMessage || 'Media could not be uploaded. Check the file type, size and connection, then retry.');
        }
        const uploadedAsset = await uploadResponse.json() as { public_id?: string };
        if (uploadedAsset.public_id !== signed.publicId) throw new Error('The uploaded file could not be verified.');
        const confirmResponse = await fetch('/api/feed/media/confirm', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ publicId: signed.publicId, resourceType: signed.resourceType, ...(purpose === 'comment' ? { purpose } : {}) }) });
        const confirmed = await confirmResponse.json() as { mediaUrl?: string; error?: string };
        if (!confirmResponse.ok || !confirmed.mediaUrl) throw new Error(confirmed.error ?? 'The uploaded file could not be verified.');
        uploaded.push(confirmed.mediaUrl);
      }
      const attachmentLabel = purpose === 'comment' ? `comment attachment${uploaded.length === 1 ? '' : 's'}` : format === 'video' ? 'video' : uploaded.length === 1 ? 'image' : 'images';
      onChange([...mediaUrls, ...uploaded]); setMessage(`${uploaded.length} ${attachmentLabel} attached.`);
    } catch (error) { if (uploaded.length > 0) onChange([...mediaUrls, ...uploaded]); setMessage(error instanceof Error ? error.message : 'Media could not be uploaded.'); }
    finally { onBusyChange(false); setUploading(false); setProgress(''); }
  }
  const inputId = `media-${purpose}-${format}`;
  const accept = format === 'video' ? 'video/mp4,video/webm,video/quicktime,.mov' : purpose === 'comment' ? 'image/jpeg,image/png,image/webp,image/gif' : 'image/jpeg,image/png,image/webp';
  return <div className="composer-upload"><label htmlFor={inputId}>Add {format === 'video' ? 'a video' : purpose === 'comment' ? 'images or GIFs' : 'photos'}<input id={inputId} type="file" accept={accept} multiple={format === 'photo'} disabled={uploading} onChange={(event) => void upload(event)}/></label><small>{format === 'video' ? 'One MP4, WebM or MOV video · up to 100 MB · 90 seconds maximum.' : purpose === 'comment' ? `Up to ${fileLimit} JPEG, PNG, WebP or GIF images · 5 MB maximum each.` : 'Up to 10 JPEG, PNG or WebP images · 20 MB maximum each.'}</small>{progress && <p role="status">{progress}</p>}{message && <p role={message.endsWith('attached.') ? 'status' : 'alert'}>{message}</p>}<ul aria-label="Attached media">{mediaUrls.map((url, index) => <li key={url}><span>Media {index + 1} attached</span><button type="button" onClick={() => onChange(mediaUrls.filter((item) => item !== url))} aria-label={`Remove media ${index + 1}`}>Remove</button></li>)}</ul></div>;
}
