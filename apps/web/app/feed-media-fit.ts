export type FeedMediaFit = 'cover' | 'contain';

const COVER_ASPECT_RATIO_TOLERANCE = 1.12;

export function getFeedMediaFit(mediaAspectRatio: number, viewportAspectRatio: number): FeedMediaFit {
  if (!Number.isFinite(mediaAspectRatio) || !Number.isFinite(viewportAspectRatio)
    || mediaAspectRatio <= 0 || viewportAspectRatio <= 0) {
    return 'contain';
  }

  const ratioDifference = Math.max(
    mediaAspectRatio / viewportAspectRatio,
    viewportAspectRatio / mediaAspectRatio,
  );

  return ratioDifference <= COVER_ASPECT_RATIO_TOLERANCE ? 'cover' : 'contain';
}
