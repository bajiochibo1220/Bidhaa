export interface NavigationItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly disabled?: boolean;
}

export interface NavigationAttributes {
  readonly 'aria-current': 'page' | undefined;
  readonly 'aria-disabled': 'true' | undefined;
}

export function getActiveNavigationItem(
  items: readonly NavigationItem[],
  currentHref: string,
): NavigationItem | undefined {
  return items.find((item) => !item.disabled && item.href === currentHref);
}

export function getNavigationAttributes(
  item: NavigationItem,
  currentHref: string,
): NavigationAttributes {
  return {
    'aria-current': item.href === currentHref && !item.disabled ? 'page' : undefined,
    'aria-disabled': item.disabled ? 'true' : undefined,
  };
}

export type NavigationBreakpoint = 'phone' | 'tablet' | 'desktop';
export type NavigationRole = 'public' | 'admin' | 'provider';

export function detectNavigationBreakpoint(width: number): NavigationBreakpoint {
  if (!Number.isFinite(width) || width < 0) throw new Error('Navigation width must be a non-negative number');
  if (width < 768) return 'phone';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

export function getRoleBottomNavigation(role: NavigationRole): readonly NavigationItem[] {
  const base: readonly NavigationItem[] = Object.freeze([
    { id: 'home', label: 'Home', href: '/' },
    { id: 'notifications', label: 'Notifications', href: '/notifications' },
    { id: 'calendar', label: 'Calendar', href: '/calendar' },
    { id: 'create', label: 'Create', href: '/create' },
    { id: role === 'provider' ? 'emergency' : 'profile', label: role === 'provider' ? 'Emergency' : 'Profile', href: role === 'provider' ? '/emergency' : '/profile' },
  ]);
  return base.slice(0, 5);
}

export function trimNavigationHistory(history: readonly string[]): readonly string[] {
  return Object.freeze(history.slice(-50));
}

export function getBreadcrumbItems(pathname: string): readonly { readonly label: string; readonly href: string }[] {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) return Object.freeze([{ label: 'Home', href: '/' }]);
  const items = [{ label: 'Home', href: '/' }];
  let href = '';
  segments.forEach((segment) => {
    href += `/${segment}`;
    items.push({ label: segment.charAt(0).toUpperCase() + segment.slice(1), href });
  });
  return Object.freeze(items);
}

export function getMobileBreadcrumb(items: readonly string[]): { readonly prefix: '...' | ''; readonly items: readonly string[] } {
  if (items.length <= 2) return Object.freeze({ prefix: '' as const, items: Object.freeze([...items]) });
  return Object.freeze({ prefix: '...' as const, items: Object.freeze(items.slice(-2)) });
}

export function createReturnContext(href: string, state: Record<string, unknown>): { readonly href: string; readonly scrollY: number; readonly state: Readonly<Record<string, unknown>> } {
  if (!href.startsWith('/')) throw new Error('Return href must be an internal path');
  const scrollY = typeof state.scrollY === 'number' ? state.scrollY : 0;
  return Object.freeze({ href, scrollY, state: Object.freeze({ ...state }) });
}

export function createDeepLink(href: string, params: Readonly<Record<string, string>>): string {
  if (!href.startsWith('/')) throw new Error('Deep link href must be an internal path');
  const query = new URLSearchParams(params).toString();
  return query ? `${href}?${query}` : href;
}

export function preserveNavigationPosition(href: string, scrollY: number): { readonly href: string; readonly scrollY: number } {
  if (!href.startsWith('/')) throw new Error('Navigation href must be an internal path');
  if (!Number.isFinite(scrollY) || scrollY < 0) throw new Error('Scroll position must be non-negative');
  return Object.freeze({ href, scrollY });
}

export function getNavigationKpiStatus(): Readonly<{ navDepth: string; statePreservation: string; deadEndPages: string; commandPaletteUsage: string; breadcrumbVisibility: string }> {
  return Object.freeze({
    navDepth: '≤ 3 taps target',
    statePreservation: '100% target',
    deadEndPages: '0 target',
    commandPaletteUsage: '≥ 20% target',
    breadcrumbVisibility: '100% target',
  });
}

export function getNavigationLabel(itemCount: number): string {
  if (!Number.isInteger(itemCount) || itemCount < 0) {
    throw new Error('Navigation item count must be a non-negative integer');
  }

  return `Navigation with ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`;
}
