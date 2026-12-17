export type MediaFrameAspectRatio = '1:1' | '4:3' | '16:9';

export interface MediaUploadMetadata {
  readonly altText: string;
  readonly caption: string;
  readonly privacy: 'private' | 'authorized' | 'public';
}

export function getMediaFrameStyle(aspectRatio: MediaFrameAspectRatio): { readonly aspectRatio: string } {
  const values: Record<MediaFrameAspectRatio, string> = {
    '1:1': '1 / 1',
    '4:3': '4 / 3',
    '16:9': '16 / 9',
  };
  return Object.freeze({ aspectRatio: values[aspectRatio] });
}

export function validateMediaUploadMetadata(input: MediaUploadMetadata): readonly string[] {
  const errors: string[] = [];
  if (input.privacy === 'public' && !input.altText.trim()) errors.push('Alternative text is required for public media');
  if (input.caption.length > 500) errors.push('Caption must be 500 characters or fewer');
  return Object.freeze(errors);
}

export type MediaLibraryFilter = 'All' | 'Images' | 'Videos' | 'Docs';

export interface MediaLibraryItem {
  readonly id: string;
  readonly kind: 'image' | 'video' | 'document';
  readonly label: string;
}

export function filterMediaLibraryItems<T extends MediaLibraryItem>(items: readonly T[], filter: MediaLibraryFilter): readonly T[] {
  if (filter === 'All') return Object.freeze([...items]);
  const kind = filter === 'Images' ? 'image' : filter === 'Videos' ? 'video' : 'document';
  return Object.freeze(items.filter((item) => item.kind === kind));
}

export function getMediaCaptionText(caption: string): string {
  const normalized = caption.trim();
  if (!normalized) return 'Caption unavailable';
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

export function getMediaVideoActions(): readonly ['like', 'comment', 'share', 'save', 'facility'] {
  return Object.freeze(['like', 'comment', 'share', 'save', 'facility']);
}
