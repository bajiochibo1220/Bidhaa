export interface NavigationDestination {
  readonly routeId: string;
  readonly label: string;
  readonly href: string;
  readonly category: string;
  readonly requiresAuth: boolean;
  readonly icon?: string;
}

export interface NavigationBreadcrumb {
  readonly label: string;
  readonly href: string;
}

export interface NavigationShellState {
  readonly authenticatedSubjectId?: string;
  readonly activeCategory?: string;
  readonly breadcrumbs: readonly NavigationBreadcrumb[];
}

export interface NavigationHistoryEntry {
  readonly href: string;
  readonly label: string;
  readonly visitedAt: string;
}

export interface NavigationStateSnapshot {
  readonly href: string;
  readonly scrollY: number;
  readonly filters: Readonly<Record<string, string>>;
  readonly activeTab?: string;
  readonly formDraft?: Readonly<Record<string, unknown>>;
}

export interface CommandPaletteItem {
  readonly routeId: string;
  readonly label: string;
  readonly href: string;
}

export class SharedNavigationShell {
  private readonly destinations = new Map<string, NavigationDestination>();
  private readonly history: NavigationHistoryEntry[] = [];
  private readonly snapshots = new Map<string, NavigationStateSnapshot>();

  registerDestination(input: NavigationDestination): NavigationDestination {
    if (!input.routeId.trim() || !input.label.trim() || !input.href.trim() || !input.category.trim()) {
      throw new TypeError('Navigation route id, label, href and category are required');
    }
    if (!input.href.startsWith('/')) throw new TypeError('Navigation href must be rooted');
    const destination = Object.freeze({ ...input });
    this.destinations.set(input.routeId, destination);
    return destination;
  }

  listDestinations(state: NavigationShellState): readonly NavigationDestination[] {
    return Object.freeze([...this.destinations.values()].filter((destination) =>
      (!state.activeCategory || destination.category === state.activeCategory) &&
      (!destination.requiresAuth || state.authenticatedSubjectId !== undefined)));
  }

  resolveDestination(routeId: string, state: NavigationShellState): NavigationDestination | undefined {
    const destination = this.destinations.get(routeId);
    if (!destination || (destination.requiresAuth && !state.authenticatedSubjectId)) return undefined;
    return destination;
  }

  safeBreadcrumbs(breadcrumbs: readonly NavigationBreadcrumb[]): readonly NavigationBreadcrumb[] {
    return Object.freeze(breadcrumbs.filter((breadcrumb) => breadcrumb.label.trim() && breadcrumb.href.startsWith('/')).map((breadcrumb) => Object.freeze({ ...breadcrumb })));
  }

  rememberPage(href: string, label: string, visitedAt: string = new Date().toISOString()): readonly NavigationHistoryEntry[] {
    if (!href.startsWith('/') || !label.trim()) throw new TypeError('Navigation history href and label are required');
    this.history.push(Object.freeze({ href, label: label.trim(), visitedAt }));
    if (this.history.length > 50) this.history.shift();
    return Object.freeze([...this.history]);
  }

  listHistory(): readonly NavigationHistoryEntry[] {
    return Object.freeze([...this.history]);
  }

  contextualBack(breadcrumbs: readonly NavigationBreadcrumb[]): NavigationBreadcrumb | undefined {
    const safe = this.safeBreadcrumbs(breadcrumbs);
    return safe.length > 1 ? safe[safe.length - 2] : undefined;
  }

  saveState(snapshot: NavigationStateSnapshot): NavigationStateSnapshot {
    if (!snapshot.href.startsWith('/')) throw new TypeError('Navigation state href must be rooted');
    if (!Number.isFinite(snapshot.scrollY) || snapshot.scrollY < 0) throw new TypeError('Valid scroll position is required');
    const saved = Object.freeze({
      ...snapshot,
      filters: Object.freeze({ ...snapshot.filters }),
      ...(snapshot.formDraft ? { formDraft: Object.freeze({ ...snapshot.formDraft }) } : {}),
    });
    this.snapshots.set(snapshot.href, saved);
    return saved;
  }

  restoreState(href: string): NavigationStateSnapshot | undefined {
    return this.snapshots.get(href);
  }

  searchCommands(query: string, state: NavigationShellState): readonly CommandPaletteItem[] {
    const normalized = query.trim().toLowerCase();
    return Object.freeze(this.listDestinations(state).filter((destination) =>
      !normalized || `${destination.label} ${destination.category}`.toLowerCase().includes(normalized)).map((destination) =>
      Object.freeze({ routeId: destination.routeId, label: destination.label, href: destination.href })));
  }
}

