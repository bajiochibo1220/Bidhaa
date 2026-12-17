export type MediaType = 'image' | 'video' | 'audio' | 'document' | '3d';
export type MediaVisibility = 'private' | 'authorized' | 'public';
export type MediaStatus = 'uploading' | 'processing' | 'ready' | 'failed';
export type MediaUploadStatus = 'initiated' | 'uploading' | 'completed' | 'failed' | 'cancelled';

export const MEDIA_API_CONTRACTS = Object.freeze({
  upload: Object.freeze({ method: 'POST', path: '/api/media/upload' }),
  chunk: Object.freeze({ method: 'POST', path: '/api/media/upload/chunk' }),
  get: Object.freeze({ method: 'GET', path: '/api/media/:id' }),
  library: Object.freeze({ method: 'GET', path: '/api/media/library' }),
  delete: Object.freeze({ method: 'DELETE', path: '/api/media/:id' }),
  transform: Object.freeze({ method: 'POST', path: '/api/media/transform' }),
});

export const MEDIA_HOOK_CONTRACTS = Object.freeze([
  'useMediaUpload',
  'useMediaLibrary',
  'useMedia',
  'useMediaUrl',
] as const);

export const MEDIA_EVENTS = Object.freeze([
  'media.uploaded',
  'media.processed',
  'media.deleted',
] as const);

export interface MediaChunkPlan {
  readonly chunkSizeBytes: number;
  readonly chunkCount: number;
  readonly resumable: boolean;
}

export function createMediaChunkPlan(sizeBytes: number, chunkSizeBytes: number): MediaChunkPlan {
  if (!Number.isSafeInteger(sizeBytes) || sizeBytes <= 0) throw new TypeError('Media size must be positive');
  if (!Number.isSafeInteger(chunkSizeBytes) || chunkSizeBytes <= 0) throw new TypeError('Chunk size must be positive');
  return Object.freeze({
    chunkSizeBytes,
    chunkCount: Math.ceil(sizeBytes / chunkSizeBytes),
    resumable: true,
  });
}

export function validateMediaSubmission(input: {
  readonly type: MediaType;
  readonly visibility: MediaVisibility;
  readonly altText: string;
  readonly caption: string;
}): { readonly valid: boolean; readonly errors: readonly string[] } {
  const errors: string[] = [];
  if (!input.altText.trim() && input.visibility === 'public') errors.push('Public media requires alternative text');
  if (input.type === 'video' && input.visibility === 'public' && !input.caption.trim()) {
    errors.push('Public videos require a caption or transcript source');
  }
  return Object.freeze({ valid: errors.length === 0, errors: Object.freeze(errors) });
}

export interface MediaFile {
  readonly mediaId: string;
  readonly ownerId: string;
  readonly type: MediaType;
  readonly url: string;
  readonly cdnUrl?: string;
  readonly thumbnailUrl?: string;
  readonly sizeBytes: number;
  readonly mimeType: string;
  readonly dimensions?: { readonly width: number; readonly height: number };
  readonly durationSeconds?: number;
  readonly altText: string;
  readonly category: string;
  readonly entityType?: string | undefined;
  readonly entityId: string;
  readonly visibility: MediaVisibility;
  readonly status?: MediaStatus | undefined;
  readonly createdAt?: string | undefined;
}

export interface MediaUpload {
  readonly uploadId: string;
  readonly ownerId?: string | undefined;
  readonly userId?: string | undefined;
  readonly mediaId: string;
  readonly progressPercent: number;
  readonly chunkCount: number;
  readonly receivedChunks: readonly number[];
  readonly chunks?: readonly number[] | undefined;
  readonly resumable: boolean;
  readonly status: MediaUploadStatus;
  readonly startedAt?: Date | undefined;
  readonly completedAt?: Date | undefined;
  readonly error?: string | undefined;
}

export interface MediaStorageAdapter {
  createUpload(ownerId: string, metadata: Omit<MediaFile, 'mediaId' | 'url' | 'cdnUrl'>): Promise<{ status: 'unconfigured' }>;
  deliver(media: MediaFile, requesterSubjectId?: string): Promise<{ status: 'delivered' | 'denied' | 'unconfigured'; url?: string }>;
}

export interface MediaCdnDeliveryAdapter {
  deliver(media: MediaFile, requesterSubjectId?: string): Promise<{ status: 'delivered' | 'denied' | 'unconfigured'; url?: string }>;
}

export interface MediaTransformationRequest {
  readonly format: 'webp' | 'avif';
  readonly width?: number;
  readonly height?: number;
}

export interface MediaTransformationAdapter {
  transform(media: MediaFile, request: MediaTransformationRequest): Promise<{ status: 'unconfigured' | 'ready'; url?: string }>;
}

export interface MediaStreamingAdapter {
  createHls(media: MediaFile): Promise<{ status: 'unconfigured' | 'ready'; url?: string }>;
}

export class UnconfiguredMediaStorageAdapter implements MediaStorageAdapter {
  async createUpload(_ownerId: string, _metadata: Omit<MediaFile, 'mediaId' | 'url' | 'cdnUrl'>): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }
  async deliver(_media: MediaFile, _requesterSubjectId?: string): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }
}

export class UnconfiguredMediaCdnAdapter implements MediaCdnDeliveryAdapter {
  async deliver(_media: MediaFile, _requesterSubjectId?: string): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }
}

export class UnconfiguredMediaTransformationAdapter implements MediaTransformationAdapter {
  async transform(_media: MediaFile, _request: MediaTransformationRequest): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }
}

export class UnconfiguredMediaStreamingAdapter implements MediaStreamingAdapter {
  async createHls(_media: MediaFile): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }
}

export class SharedMediaStore {
  private readonly media = new Map<string, MediaFile>();
  private readonly uploads = new Map<string, MediaUpload>();

  addMedia(input: MediaFile): MediaFile {
    if (!input.mediaId.trim() || !input.ownerId.trim() || !input.mimeType.trim() || !input.category.trim() || !input.entityId.trim()) {
      throw new TypeError('Media id, owner, mime type, category and entity are required');
    }
    if (!['image', 'video', 'audio', 'document', '3d'].includes(input.type)) throw new TypeError('Invalid media type');
    if (!Number.isSafeInteger(input.sizeBytes) || input.sizeBytes < 0) throw new TypeError('Media size must be a non-negative integer');
    if (input.dimensions && (!Number.isSafeInteger(input.dimensions.width) || !Number.isSafeInteger(input.dimensions.height) || input.dimensions.width < 1 || input.dimensions.height < 1)) {
      throw new TypeError('Invalid media dimensions');
    }
    if (input.durationSeconds !== undefined && (!Number.isSafeInteger(input.durationSeconds) || input.durationSeconds < 0)) throw new TypeError('Invalid media duration');
    if (!['private', 'authorized', 'public'].includes(input.visibility)) throw new TypeError('Invalid media visibility');
    const status = input.status ?? 'ready';
    if (!['uploading', 'processing', 'ready', 'failed'].includes(status)) {
      throw new TypeError('Invalid media status');
    }
    if (input.visibility === 'public' && input.altText.trim() === '') throw new TypeError('Public media requires alternative text');
    const file = Object.freeze({
      ...input,
      entityType: input.entityType?.trim() || undefined,
      status: input.status ?? 'ready',
      createdAt: input.createdAt ?? new Date().toISOString(),
      ...(input.dimensions ? { dimensions: Object.freeze({ ...input.dimensions }) } : {}),
    });
    this.media.set(input.mediaId, file);
    return file;
  }

  getMedia(mediaId: string, requesterSubjectId?: string): MediaFile | undefined {
    const file = this.media.get(mediaId);
    if (!file) return undefined;
    if (file.visibility === 'private' && requesterSubjectId !== file.ownerId) return undefined;
    if (file.visibility === 'authorized' && !requesterSubjectId) return undefined;
    return file;
  }

  listMedia(ownerId: string, requesterSubjectId: string, category?: string): readonly MediaFile[] {
    if (ownerId !== requesterSubjectId) return Object.freeze([]);
    return Object.freeze([...this.media.values()].filter((file) => file.ownerId === ownerId && (!category || file.category === category)));
  }

  initiateUpload(input: { ownerId?: string; userId?: string; mediaId: string; chunkCount: number; resumable: boolean }, uploadId = crypto.randomUUID(), requesterSubjectId?: string): MediaUpload {
    const ownerId = input.ownerId ?? input.userId;
    if (!ownerId?.trim() || !input.mediaId.trim()) throw new TypeError('Upload owner and media id are required');
    if (requesterSubjectId && requesterSubjectId !== ownerId) throw new TypeError('Unauthorized upload owner');
    if (!Number.isSafeInteger(input.chunkCount) || input.chunkCount < 1) throw new TypeError('Upload chunk count must be positive');
    const upload: MediaUpload = Object.freeze({
      uploadId, ownerId, userId: ownerId, mediaId: input.mediaId, chunkCount: input.chunkCount,
      progressPercent: 0, receivedChunks: Object.freeze([]), chunks: Object.freeze([]), resumable: input.resumable,
      status: 'initiated', startedAt: new Date(),
    });
    this.uploads.set(uploadId, upload);
    return upload;
  }

  receiveChunk(uploadId: string, chunkNumber: number, requesterOwnerId: string): MediaUpload {
    const upload = this.uploads.get(uploadId);
    if (!upload || (upload.ownerId ?? upload.userId) !== requesterOwnerId) throw new TypeError('Unknown upload or unauthorized owner');
    if (upload.status === 'completed') throw new TypeError('Cannot receive chunks for a completed upload');
    if (upload.status === 'failed') throw new TypeError('Cannot receive chunks for a failed upload; retry it first');
    if (upload.status === 'cancelled') throw new TypeError('Cannot receive chunks for a cancelled upload');
    if (!Number.isSafeInteger(chunkNumber) || chunkNumber < 1 || chunkNumber > upload.chunkCount) throw new TypeError('Invalid upload chunk');
    const received = [...new Set([...upload.receivedChunks, chunkNumber])];
    const progressPercent = Math.round((received.length / upload.chunkCount) * 100);
    const updated: MediaUpload = Object.freeze({
      ...upload, receivedChunks: Object.freeze(received), chunks: Object.freeze(received), progressPercent,
      status: progressPercent === 100 ? 'completed' : 'uploading',
      ...(progressPercent === 100 ? { completedAt: new Date() } : {}),
    });
    this.uploads.set(uploadId, updated);
    return updated;
  }

  failUpload(uploadId: string, requesterOwnerId: string, error = 'Upload failed'): MediaUpload | undefined {
    const upload = this.uploads.get(uploadId);
    if (!upload || (upload.ownerId ?? upload.userId) !== requesterOwnerId) return undefined;
    if (upload.status === 'completed' || upload.status === 'cancelled') return upload;
    const updated = Object.freeze({ ...upload, status: 'failed' as const, error });
    this.uploads.set(uploadId, updated);
    return updated;
  }

  cancelUpload(uploadId: string, requesterOwnerId: string): MediaUpload | undefined {
    const upload = this.uploads.get(uploadId);
    if (!upload || (upload.ownerId ?? upload.userId) !== requesterOwnerId) return undefined;
    if (upload.status === 'completed') return upload;
    const { error: _error, ...rest } = upload;
    const updated = Object.freeze({ ...rest, status: 'cancelled' as const, completedAt: new Date() });
    this.uploads.set(uploadId, updated);
    return updated;
  }

  retryUpload(uploadId: string, requesterOwnerId: string): MediaUpload | undefined {
    const upload = this.uploads.get(uploadId);
    if (!upload || (upload.ownerId ?? upload.userId) !== requesterOwnerId) return undefined;
    if (upload.status !== 'failed') return undefined;
    const { completedAt: _completedAt, error: _error, ...rest } = upload;
    const updated = Object.freeze({
      ...rest, status: 'initiated' as const, progressPercent: 0,
      receivedChunks: Object.freeze([]), chunks: Object.freeze([]), startedAt: new Date(),
    });
    this.uploads.set(uploadId, updated);
    return updated;
  }

  getUpload(uploadId: string, requesterOwnerId: string): MediaUpload | undefined {
    const upload = this.uploads.get(uploadId);
    return (upload?.ownerId ?? upload?.userId) === requesterOwnerId ? upload : undefined;
  }
}

