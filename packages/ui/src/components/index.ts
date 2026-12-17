export type UiComponentState = 'default' | 'hover' | 'focus' | 'active' | 'disabled' | 'loading';
export type UiIntent = 'primary' | 'secondary' | 'danger' | 'neutral';

export interface SharedComponentProps {
  readonly id?: string;
  readonly className?: string;
  readonly disabled?: boolean;
  readonly 'aria-label'?: string;
}

export function joinClassNames(...classNames: readonly (string | false | null | undefined)[]): string {
  return classNames.filter((className): className is string => Boolean(className)).join(' ');
}

export function getComponentState(options: {
  readonly disabled?: boolean;
  readonly loading?: boolean;
  readonly active?: boolean;
}): UiComponentState {
  if (options.disabled) return 'disabled';
  if (options.loading) return 'loading';
  if (options.active) return 'active';
  return 'default';
}

export const BUTTON_VARIANTS = Object.freeze(['primary', 'secondary', 'ghost', 'outline', 'danger', 'emergency', 'icon', 'icon-label'] as const);
export const BUTTON_SIZES = Object.freeze(['sm', 'md', 'lg', 'icon-sm', 'icon-md', 'icon-lg'] as const);
export const CARD_VARIANTS = Object.freeze(['default', 'elevated', 'outlined', 'interactive', 'media', 'feed'] as const);
export const BADGE_VARIANTS = Object.freeze(['default', 'success', 'warning', 'danger', 'info', 'outline'] as const);
export const AVATAR_SIZES = Object.freeze(['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const);

export type ThemeMode = 'light' | 'dark' | 'auto';
export function getThemeMode(value: string | null | undefined): ThemeMode {
  return value === 'light' || value === 'dark' || value === 'auto' ? value : 'auto';
}

export function getComponentVariantClass(family: 'button' | 'card' | 'input' | 'feedback', variant: string): string {
  if (!family.trim() || !variant.trim()) throw new Error('Component family and variant are required');
  return `${family} ${family}--${variant.trim().toLowerCase()}`;
}

export function getActionAttributes(options: {
  readonly label: string;
  readonly disabled?: boolean;
  readonly loading?: boolean;
}): { readonly 'aria-label': string; readonly 'aria-busy': boolean; readonly disabled: boolean } {
  if (options.label.trim().length === 0) {
    throw new Error('Accessible action labels must not be empty');
  }

  return {
    'aria-label': options.label.trim(),
    'aria-busy': Boolean(options.loading),
    disabled: Boolean(options.disabled || options.loading),
  };
}
