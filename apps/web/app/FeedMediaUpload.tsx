'use client';

import { useState, type ChangeEvent } from 'react';
import { SOCIAL_MEDIA_LIMITS } from '../../../domains/social-platform/src/media/index.ts';

const IMAGE_MIME_TYPES: Readonly<Record<string, string>> = Object.freeze({ jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif' });
const VIDEO_MIME_TYPES: Readonly<Record<string, string>> = Object.freeze({ mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime' });

function normalizedFileType(file: File): string {
  if (file.type && file.type !== 'application/octet-stream') return file.type;
  const extension = file.name.split('.').at(-1)?.toLowerCase() ?? '';
  return IMAGE_MIME_TYPES[extension] ?? VIDEO_MIME_TYPES[extension] ?? file.type ?? '';
}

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

export default function FeedMediaUpload({ format, mediaUrls, onChange, onBusyChange, nextPath, purpose = 'post', maxFiles, disabled = false, showAttachments = true }: {
  readonly format: 'photo' | 'video' | 'file'; readonly mediaUrls: readonly string[]; readonly onChange: (urls: readonly string[]) => void; readonly onBusyChange: (busy: boolean) => void; readonly nextPath: string; readonly purpose?: 'post' | 'comment'; readonly maxFiles?: number; readonly disabled?: boolean; readonly showAttachments?: boolean;
}) {
  const [progress, setProgress] = useState('');
  const [message, setMessage] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileLimit = maxFiles ?? (format === 'video' ? 1 : format === 'file' ? 4 : 10);
  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []); event.target.value = '';
    if (!files.length || uploading || disabled) return;
    if ((format === 'video' || format === 'file') && (files.length !== 1 || (format === 'video' && mediaUrls.length > 0))) { setMessage(format === 'video' ? 'Add one video per post.' : 'Add one document at a time.'); return; }
    if (mediaUrls.length + files.length > fileLimit) { setMessage(`You can attach up to ${fileLimit} ${purpose === 'comment' ? 'items to a comment' : 'items to a post'}.`); return; }
    onBusyChange(true); setUploading(true); setMessage('');
    const uploaded: string[] = [];
    try {
      for (let index = 0; index < files.length; index += 1) {
        let file = files[index]; if (!file) continue;
        const originalType = normalizedFileType(file);
        if (format === 'video') {
          if (!['video/mp4', 'video/webm', 'video/quicktime'].includes(originalType) || file.size > SOCIAL_MEDIA_LIMITS.videoBytes) throw new Error('Choose an MP4, WebM or MOV video up to 100 MB.');
          const videoFile: File = file;
          const duration = await new Promise<number>((resolve, reject) => { const url = URL.createObjectURL(videoFile); const video = document.createElement('video'); video.preload = 'metadata'; video.onloadedmetadata = () => { URL.revokeObjectURL(url); resolve(video.duration); }; video.onerror = () => { URL.revokeObjectURL(url); reject(new Error('This video could not be opened.')); }; video.src = url; });
          if (!Number.isFinite(duration) || duration <= 0 || duration > 90) throw new Error('Videos must be 90 seconds or shorter.');
        } else if (format === 'photo') {
          const allowedImageTypes = purpose === 'comment' ? ['image/jpeg', 'image/png', 'image/webp', 'image/gif'] : ['image/jpeg', 'image/png', 'image/webp'];
          if (!allowedImageTypes.includes(originalType)) throw new Error(purpose === 'comment' ? 'Choose a JPEG, PNG, WebP or GIF image.' : 'Choose a JPEG, PNG or WebP image.');
          if (originalType !== 'image/gif') file = await compressImage(file);
          const maxBytes = purpose === 'comment' ? SOCIAL_MEDIA_LIMITS.commentImageBytes : SOCIAL_MEDIA_LIMITS.imageBytes;
          if (file.size > maxBytes) throw new Error(purpose === 'comment' ? 'Each comment image must be 20 MB or smaller.' : 'Each image must be 20 MB or smaller after compression.');
        } else {
          if (purpose !== 'comment' || !/\.(pdf|txt|csv|doc|docx|xls|xlsx|ppt|pptx|rtf)$/iu.test(file.name)) throw new Error('Choose a PDF, text, CSV, Word, Excel, PowerPoint or RTF document.');
          if (file.size > SOCIAL_MEDIA_LIMITS.commentDocumentBytes) throw new Error('Each comment document must be 50 MB or smaller.');
        }
        setProgress(`Uploading ${index + 1} of ${files.length}…`);
        const signResponse = await fetch('/api/feed/media/sign', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ contentType: normalizedFileType(file) || 'application/octet-stream', fileName: file.name, size: file.size, ...(purpose === 'comment' ? { purpose } : {}) }) });
        const signed = await signResponse.json() as { uploadUrl?: string; apiKey?: string; signature?: string; resourceType?: 'image' | 'video' | 'raw'; publicId?: string; parameters?: Record<string, string>; error?: string };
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
      const attachmentLabel = purpose === 'comment' ? `comment attachment${uploaded.length === 1 ? '' : 's'}` : format === 'video' ? 'video' : uploaded.length === 1 ? format === 'file' ? 'document' : 'image' : 'images';
      onChange([...mediaUrls, ...uploaded]); setMessage(`${uploaded.length} ${attachmentLabel} attached.`);
    } catch (error) { if (uploaded.length > 0) onChange([...mediaUrls, ...uploaded]); setMessage(error instanceof Error ? error.message : 'Media could not be uploaded.'); }
    finally { onBusyChange(false); setUploading(false); setProgress(''); }
  }
  const inputId = `media-${purpose}-${format}`;
  const accept = format === 'video' ? 'video/mp4,video/webm,video/quicktime,.mov' : format === 'file' ? '.pdf,.txt,.csv,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.rtf' : purpose === 'comment' ? 'image/jpeg,image/png,image/webp,image/gif' : 'image/jpeg,image/png,image/webp';
  const title = format === 'video' ? 'Add a video' : format === 'file' ? 'Attach a document' : purpose === 'comment' ? 'Attach an image' : 'Add photos';
  return <div className={`composer-upload${purpose === 'comment' ? ' composer-upload-comment' : ''}`}><label htmlFor={inputId} aria-label={title}>{purpose === 'comment' && <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{format === 'file' ? <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></> : <><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></>}</svg>}<span>{title}</span><input id={inputId} type="file" accept={accept} multiple={format === 'photo'} disabled={uploading || disabled} onChange={(event) => void upload(event)}/></label><small>{format === 'video' ? 'One MP4, WebM or MOV video · up to 100 MB · 90 seconds maximum.' : format === 'file' ? `PDF, text, CSV, Office or RTF · ${SOCIAL_MEDIA_LIMITS.commentDocumentBytes / (1024 * 1024)} MB maximum each.` : purpose === 'comment' ? `Up to ${fileLimit} JPEG, PNG, WebP or GIF images · 20 MB maximum each.` : 'Up to 10 JPEG, PNG or WebP images · 20 MB maximum each.'}</small>{progress && <p role="status">{progress}</p>}{message && <p role={message.endsWith('attached.') ? 'status' : 'alert'}>{message}</p>}{showAttachments && <ul aria-label="Attached media">{mediaUrls.map((url, index) => <li key={url}><span>Attachment {index + 1}</span><button type="button" onClick={() => onChange(mediaUrls.filter((item) => item !== url))} aria-label={`Remove attachment ${index + 1}`}>Remove</button></li>)}</ul>}</div>;
}
