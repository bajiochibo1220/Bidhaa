'use client';

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { getSocialMediaKind, SOCIAL_MEDIA_LIMITS, type SocialMediaKind } from '../../../../domains/social-platform/src/media/index.ts';
import Picker, { type PickerOption } from '../Picker';
import { uploadSocialAsset } from '../social-upload';
const MAX_IMAGES = 10;
const MAX_VIDEO_BYTES = SOCIAL_MEDIA_LIMITS.videoBytes;
const MAX_AUDIO_BYTES = SOCIAL_MEDIA_LIMITS.audioBytes;
const MAX_DOCUMENT_BYTES = SOCIAL_MEDIA_LIMITS.documentBytes;
const MAX_AUDIO_SECONDS = 300;

type PostMediaKind = SocialMediaKind;
const FILE_MIME_TYPES: Readonly<Record<string, string>> = Object.freeze({
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif',
  mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime',
  mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4', aac: 'audio/aac', ogg: 'audio/ogg',
  pdf: 'application/pdf', txt: 'text/plain', csv: 'text/csv', rtf: 'application/rtf', doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
});

function fileExtension(file: File): string {
  return file.name.split('.').at(-1)?.toLowerCase() ?? '';
}

function postMediaKind(file: File): PostMediaKind | null {
  return getSocialMediaKind(fileExtension(file));
}

function uploadContentType(file: File, kind: PostMediaKind): string {
  const expectedPrefix = kind === 'photo' ? 'image/' : kind === 'video' ? 'video/' : kind === 'audio' ? 'audio/' : '';
  return file.type && (!expectedPrefix || file.type.startsWith(expectedPrefix)) ? file.type : FILE_MIME_TYPES[fileExtension(file)] ?? 'application/octet-stream';
}

async function compressImage(file: File): Promise<File> {
  if (!('createImageBitmap' in window) || file.size < 700 * 1024) return file;
  let bitmap: ImageBitmap;
  try { bitmap = await createImageBitmap(file); } catch { return file; }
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

function audioDuration(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const audio = document.createElement('audio');
    audio.preload = 'metadata';
    audio.onloadedmetadata = () => { URL.revokeObjectURL(url); resolve(audio.duration); };
    audio.onerror = () => { URL.revokeObjectURL(url); reject(new Error('This audio file could not be opened.')); };
    audio.src = url;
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
  const [editId, setEditId] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const requestedEditId = new URLSearchParams(window.location.search).get('edit');
    if (requestedEditId) {
      setEditId(requestedEditId);
      setBusy(true);
      void fetch(`/api/feed/posts/${encodeURIComponent(requestedEditId)}`, { cache: 'no-store' }).then(async (response) => {
        const result = await response.json() as { post?: { body?: string; title?: string | null; format?: string; mediaUrls?: readonly string[]; mediaUrl?: string | null; visibility?: string; allowComments?: boolean; allowShares?: boolean; allowSaves?: boolean }; viewerOwns?: boolean; error?: string };
        if (!response.ok || !result.post || !result.viewerOwns) throw new Error(result.error ?? 'This post cannot be edited.');
        const media = result.post.mediaUrls?.length ? result.post.mediaUrls : result.post.mediaUrl ? [result.post.mediaUrl] : [];
        setBody(result.post.body ?? ''); setTitle(result.post.title ?? ''); setMediaUrls(media);
        setFormat(result.post.format ?? (media.length ? 'photo' : 'text'));
        setPrivacy(result.post.visibility === 'private' ? 'private' : result.post.visibility === 'public' ? 'public' : 'followers');
        setAllowComments(result.post.allowComments ?? true);
        setAllowShares(result.post.allowShares ?? true);
        setAllowSaves(result.post.allowSaves ?? true);
      }).catch((cause: unknown) => setStatus(cause instanceof Error ? cause.message : 'This post could not be loaded for editing.')).finally(() => setBusy(false));
      return;
    }
    const saved = window.localStorage.getItem('bidhaalink-post-draft');
    if (!saved) return;
    try {
      const draft = JSON.parse(saved) as { body?: string; format?: string; title?: string; mediaUrls?: string[] };
      const restoredMedia = Array.isArray(draft.mediaUrls) ? draft.mediaUrls.slice(0, MAX_IMAGES) : [];
      setBody(draft.body ?? '');
      setTitle(draft.title ?? '');
      setMediaUrls(restoredMedia);
      setFormat(restoredMedia.length ? ['photo', 'video', 'audio', 'file'].includes(draft.format ?? '') ? draft.format! : 'photo' : 'text');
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
      const kind = files[0] ? postMediaKind(files[0]) : null;
      if (!kind || files.some((file) => postMediaKind(file) !== kind)) throw new Error('Choose supported files of one type per post: photos, video, audio or documents.');
      if (format !== 'text' && format !== kind) throw new Error(`Remove the attached ${format} before adding ${kind === 'file' ? 'documents' : kind}.`);
      if (kind === 'audio' && (files.length !== 1 || mediaUrls.length > 0)) throw new Error('Add one audio file per post.');
      if (files.length + mediaUrls.length > MAX_IMAGES) throw new Error('You can attach up to 10 files to a post.');
      const uploaded: string[] = [];
      for (let index = 0; index < files.length; index += 1) {
        const selectedFile = files[index];
        if (!selectedFile) continue;
        let file: File = selectedFile;
        if (kind === 'video') {
          if (file.size > MAX_VIDEO_BYTES) throw new Error('Videos can be up to 400 MB.');
          const duration = await videoDuration(file);
          if (!Number.isFinite(duration) || duration <= 0 || duration > SOCIAL_MEDIA_LIMITS.videoSeconds) throw new Error('Videos can be up to five hours long.');
        } else if (kind === 'audio') {
          if (file.size > MAX_AUDIO_BYTES) throw new Error('Audio files can be up to 100 MB.');
          if (await audioDuration(file) > MAX_AUDIO_SECONDS) throw new Error('Audio files must be five minutes or shorter.');
        } else if (kind === 'photo') {
          if (fileExtension(file) !== 'gif') file = await compressImage(file);
          if (file.size > SOCIAL_MEDIA_LIMITS.imageBytes) throw new Error('Each image must be 20 MB or smaller after compression.');
        } else if (file.size > MAX_DOCUMENT_BYTES) {
          throw new Error('Documents can be up to 50 MB.');
        }
        setUploadProgress(`Uploading ${index + 1} of ${files.length}…`);
        const signResponse = await fetch('/api/feed/media/sign', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ contentType: uploadContentType(file, kind), fileName: file.name, size: file.size }) });
        const signed = await signResponse.json() as { uploadUrl?: string; apiKey?: string; signature?: string; resourceType?: 'image' | 'video' | 'raw'; publicId?: string; parameters?: Record<string, string>; error?: string };
        if (signResponse.status === 401) { window.location.assign('/login?next=%2Fcreate'); return; }
        if (!signResponse.ok || !signed.uploadUrl || !signed.apiKey || !signed.signature || !signed.resourceType || !signed.publicId || !signed.parameters) throw new Error(signed.error ?? 'Media upload could not be prepared.');
        const uploadedPublicId = await uploadSocialAsset({ uploadUrl: signed.uploadUrl, file, apiKey: signed.apiKey, signature: signed.signature, parameters: signed.parameters, onProgress: (percent) => setUploadProgress(`Uploading ${index + 1} of ${files.length} · ${percent}%…`) });
        if (uploadedPublicId !== signed.publicId) throw new Error('The uploaded file could not be verified.');
        const confirmResponse = await fetch('/api/feed/media/confirm', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ publicId: signed.publicId, resourceType: signed.resourceType }) });
        const confirmed = await confirmResponse.json() as { mediaUrl?: string; error?: string };
        if (!confirmResponse.ok || !confirmed.mediaUrl) throw new Error(confirmed.error ?? 'The uploaded file could not be verified.');
        uploaded.push(confirmed.mediaUrl);
      }
      setMediaUrls((current) => [...current, ...uploaded]);
      setFormat(kind);
      const kindLabel = kind === 'photo' ? uploaded.length === 1 ? 'photo' : 'photos' : kind === 'file' ? uploaded.length === 1 ? 'document' : 'documents' : kind;
      setStatus(`${uploaded.length} ${kindLabel} attached.`);
    } catch (error) { setStatus(error instanceof Error ? error.message : 'Media could not be uploaded.'); }
    finally { setUploading(false); setUploadProgress(''); }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setStatus('');
    try {
      const response = await fetch(editId ? `/api/feed/posts/${encodeURIComponent(editId)}` : '/api/feed/posts', { method: editId ? 'PATCH' : 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ body, title, format, mediaUrls, privacy, allowComments, allowShares, allowSaves }) });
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
    <header><p className="eyebrow">Share with your community</p><h1 id="composer-title">{editId ? 'Edit your post' : 'Create a post'}</h1></header>
    <form className="composer-form" onSubmit={(event) => void submit(event)}>
      <label>What would you like to share?<textarea value={body} onChange={(event) => setBody(event.target.value)} maxLength={5000} required={mediaUrls.length === 0} placeholder="Write a caption or share something useful" /></label>
      <label>Title <span className="auth-optional">optional</span><input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={180} /></label>
      <label>Privacy<Picker label="Privacy" value={privacy} options={[{ value: 'public', label: 'Public' }, { value: 'followers', label: 'Followers' }, { value: 'friends', label: 'Friends' }, { value: 'private', label: 'Only me' }]} onChange={(value) => setPrivacy(value ?? 'public')}/></label>
      <fieldset className="composer-interactions"><legend>Interactions</legend><label><input type="checkbox" checked={allowComments} onChange={(event) => setAllowComments(event.target.checked)} />Allow comments</label><label><input type="checkbox" checked={allowShares} onChange={(event) => setAllowShares(event.target.checked)} />Allow shares</label><label><input type="checkbox" checked={allowSaves} onChange={(event) => setAllowSaves(event.target.checked)} />Allow saves</label></fieldset>
      <div className="composer-upload"><label htmlFor="post-media">Add photos, video, audio or documents<input id="post-media" ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime,.mov,audio/mpeg,audio/wav,audio/mp4,audio/aac,audio/ogg,.pdf,.txt,.csv,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.rtf" multiple onChange={(event) => void uploadFiles(event)} disabled={uploading || busy}/></label><small>Photos: up to 10 JPEG, PNG, WebP or GIF images, 20 MB each. Video: one MP4, WebM or MOV up to 400 MB and five hours. Audio: one MP3, WAV, M4A, AAC or OGG up to 100 MB and 5 minutes. Documents: PDF, TXT, CSV, Word, Excel, PowerPoint or RTF up to 50 MB each.</small>{uploadProgress && <p role="status">{uploadProgress}</p>}{mediaUrls.length > 0 && <ul aria-label="Attached media">{mediaUrls.map((url, index) => <li key={url}><span>Media {index + 1} attached</span><button type="button" onClick={() => removeMedia(url)} aria-label={`Remove media ${index + 1}`}>Remove</button></li>)}</ul>}</div>
      {status && <p role={status.includes('attached') ? 'status' : 'alert'} className="auth-message">{status}</p>}
      <div className="composer-actions"><button type="submit" disabled={busy || uploading}>{busy ? editId ? 'Saving…' : 'Publishing…' : editId ? 'Save changes' : 'Publish to the feed'}</button><a href="/">Cancel</a></div>
    </form>
  </section>;
}
