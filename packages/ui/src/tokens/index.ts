export interface UiTokens {
  readonly color: {
    readonly brand: { readonly primary: string; readonly secondary: string; readonly onPrimary: string };
    readonly surface: { readonly background: string; readonly raised: string; readonly border: string };
    readonly dark: { readonly background: string; readonly raised: string; readonly border: string };
    readonly text: { readonly primary: string; readonly muted: string; readonly inverse: string };
    readonly feedback: { readonly success: string; readonly warning: string; readonly error: string; readonly info: string };
  };
  readonly spacing: Record<string, number>;
  readonly radius: Record<string, number>;
  readonly shadows: Record<'sm' | 'md' | 'lg' | 'xl' | '2xl', string>;
  readonly typography: {
    readonly fontFamily: string;
    readonly sizes: Record<string, number>;
    readonly lineHeights: Record<'tight' | 'normal' | 'relaxed', number>;
    readonly weights: Record<'regular' | 'medium' | 'bold', number>;
  };
  readonly breakpoints: Record<'phone' | 'tablet' | 'laptop' | 'desktop' | 'wide', number>;
  readonly zIndex: Record<'base' | 'dropdown' | 'sticky' | 'overlay' | 'modal' | 'toast', number>;
  readonly motion: Record<string, number>;
}

export const uiTokens = {
  color: {
    brand: { primary: '#0A6EBD', secondary: '#0F766E', onPrimary: '#FFFFFF' },
    surface: { background: '#FFFFFF', raised: '#F7F9F8', border: '#D8DFDC' },
    dark: { background: '#111827', raised: '#1F2937', border: '#374151' },
    text: { primary: '#17211D', muted: '#5D6863', inverse: '#FFFFFF' },
    feedback: {
      success: '#16A34A',
      warning: '#F59E0B',
      error: '#DC2626',
      info: '#175CD3',
    },
  },
  spacing: {
    0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32,
    10: 40, 12: 48, 16: 64,
  },
  radius: { sm: 6, md: 8, lg: 12, xl: 16, '2xl': 24, full: 9999 },
  shadows: {
    sm: '0 1px 2px rgba(23, 50, 77, 0.08)',
    md: '0 4px 8px rgba(23, 50, 77, 0.12)',
    lg: '0 8px 16px rgba(23, 50, 77, 0.16)',
    xl: '0 12px 24px rgba(23, 50, 77, 0.18)',
    '2xl': '0 24px 48px rgba(23, 50, 77, 0.24)',
  },
  typography: {
    fontFamily: "Inter, system-ui, 'Noto Sans', sans-serif",
    sizes: { 12: 12, 14: 14, 16: 16, 18: 18, 20: 20, 24: 24, 32: 32, 40: 40, 56: 56 },
    lineHeights: { tight: 1.2, normal: 1.5, relaxed: 1.75 },
    weights: { regular: 400, medium: 500, bold: 700 },
  },
  breakpoints: { phone: 320, tablet: 768, laptop: 1024, desktop: 1440, wide: 1920 },
  zIndex: { base: 0, dropdown: 100, sticky: 200, overlay: 300, modal: 400, toast: 500 },
  motion: { 150: 150, 250: 250, 350: 350 },
} as const satisfies UiTokens;

export type UiTokenGroup = keyof UiTokens;
