export type FeedbackKind = 'success' | 'warning' | 'error' | 'info';

export interface FeedbackState {
  readonly kind: FeedbackKind;
  readonly title: string;
  readonly message: string;
  readonly actionLabel?: string;
}

export function createFeedbackState(options: FeedbackState): FeedbackState {
  if (options.title.trim().length === 0) {
    throw new Error('Feedback titles must not be empty');
  }
  if (options.message.trim().length === 0) {
    throw new Error('Feedback messages must not be empty');
  }
  if (options.actionLabel !== undefined && options.actionLabel.trim().length === 0) {
    throw new Error('Feedback action labels must not be empty');
  }

  return {
    kind: options.kind,
    title: options.title.trim(),
    message: options.message.trim(),
    ...(options.actionLabel === undefined ? {} : { actionLabel: options.actionLabel.trim() }),
  };
}

export function getFeedbackRole(kind: FeedbackKind): 'alert' | 'status' {
  return kind === 'error' || kind === 'warning' ? 'alert' : 'status';
}

export function getFeedbackLiveRegion(kind: FeedbackKind): 'assertive' | 'polite' {
  return kind === 'error' ? 'assertive' : 'polite';
}
