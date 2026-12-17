export interface AnchorRequirement {
  readonly requirementId: string;
  readonly label: string;
  readonly completed: boolean;
  readonly category?: string;
  readonly businessCount?: number;
}

export interface AnchorWindowContract {
  readonly desktopWidthPx: 360;
  readonly phoneMode: 'floating-pill-full-screen-sheet';
  readonly collapsedShowsRequirementCount: true;
  readonly closeAction: 'clearAnchor';
  readonly getFullQuoteAction: 'buildQuote';
}

export interface SharedAnchor {
  readonly anchorId: string;
  readonly userId: string;
  readonly sourceType: string;
  readonly sourceId: string;
  readonly sourceTitle: string;
  readonly context: Readonly<Record<string, unknown>>;
  readonly requirements: readonly AnchorRequirement[];
  readonly quotes: readonly string[];
  readonly explorationHistory: readonly string[];
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly expiresAt?: string | undefined;
}

export const ANCHOR_API_ROUTE_CONTRACTS = Object.freeze([
  { method: 'GET', path: '/api/anchor', runtime: 'present-in-memory' },
  { method: 'POST', path: '/api/anchor', runtime: 'present-in-memory' },
  { method: 'PATCH', path: '/api/anchor', runtime: 'present-in-memory' },
  { method: 'DELETE', path: '/api/anchor', runtime: 'present-in-memory' },
]);

export function useAnchorContract(userId: string) {
  return Object.freeze({ hookName: 'useAnchor', userId, status: 'present-in-memory' });
}

export function useSetAnchorContract(userId: string) {
  return Object.freeze({ hookName: 'useSetAnchor', userId, status: 'present-in-memory' });
}

export function useClearAnchorContract(userId: string) {
  return Object.freeze({ hookName: 'useClearAnchor', userId, status: 'present-in-memory' });
}

export function getAnchorKpiTargets() {
  return Object.freeze({ restoreMs: '<=100ms target', persistence: '100% target', returnToAnchor: '>=90% target', anchorUsage: '>=40% of sessions target', measurements: 'live telemetry unresolved' });
}

export function getAnchorWindowContract(): AnchorWindowContract {
  return Object.freeze({ desktopWidthPx: 360, phoneMode: 'floating-pill-full-screen-sheet', collapsedShowsRequirementCount: true, closeAction: 'clearAnchor', getFullQuoteAction: 'buildQuote' });
}

export class SharedAnchorStore {
  private readonly anchors = new Map<string, SharedAnchor>();

  setAnchor(input: Omit<SharedAnchor, 'explorationHistory' | 'quotes' | 'createdAt' | 'updatedAt' | 'expiresAt'> & { readonly quotes?: readonly string[]; readonly createdAt?: string; readonly updatedAt?: string; readonly expiresAt?: string }, userId: string): SharedAnchor {
    const now = input.createdAt ?? new Date().toISOString();
    if (input.userId !== userId) throw new TypeError('Anchor user mismatch');
    if (!input.anchorId.trim() || !input.sourceType.trim() || !input.sourceId.trim() || !input.sourceTitle.trim()) throw new TypeError('Anchor fields are required');
    const anchor = Object.freeze({
      ...input,
      quotes: Object.freeze([...(input.quotes ?? [])]),
      context: Object.freeze({ ...input.context }),
      requirements: Object.freeze(input.requirements.map((item) => Object.freeze({ ...item }))),
      explorationHistory: Object.freeze([]),
      createdAt: now,
      updatedAt: input.updatedAt ?? now,
      expiresAt: input.expiresAt,
    });
    this.anchors.set(anchor.anchorId, anchor);
    return anchor;
  }

  getAnchorByUser(userId: string): SharedAnchor | undefined {
    const now = Date.now();
    return [...this.anchors.values()].find((anchor) =>
      anchor.userId === userId && (!anchor.expiresAt || Date.parse(anchor.expiresAt) > now)
    );
  }

  updateAnchor(anchorId: string, userId: string, updates: Readonly<{ sourceTitle?: string; context?: Record<string, unknown>; requirements?: readonly AnchorRequirement[]; quotes?: readonly string[]; explorationHistory?: readonly string[]; expiresAt?: string }>, updatedAt = new Date().toISOString()): SharedAnchor {
    const anchor = this.getAnchor(anchorId, userId);
    if (!anchor) throw new TypeError('Anchor is missing or unauthorized');
    const updated = Object.freeze({
      ...anchor,
      ...updates,
      context: updates.context ? Object.freeze({ ...updates.context }) : anchor.context,
      requirements: updates.requirements ? Object.freeze(updates.requirements.map((item) => Object.freeze({ ...item }))) : anchor.requirements,
      quotes: updates.quotes ? Object.freeze([...updates.quotes]) : anchor.quotes,
      explorationHistory: updates.explorationHistory ? Object.freeze([...updates.explorationHistory].slice(-50)) : anchor.explorationHistory,
      updatedAt,
    });
    this.anchors.set(anchorId, updated);
    return updated;
  }

  clearAnchor(anchorId: string, userId: string): boolean {
    if (!this.getAnchor(anchorId, userId)) throw new TypeError('Anchor is missing or unauthorized');
    return this.anchors.delete(anchorId);
  }

  createAnchor(input: Omit<SharedAnchor, 'explorationHistory' | 'quotes' | 'createdAt' | 'updatedAt' | 'expiresAt'>, userId: string): SharedAnchor {
    if (input.userId !== userId) throw new TypeError('Anchor user mismatch');
    if (!input.anchorId.trim() || !input.sourceType.trim() || !input.sourceId.trim() || !input.sourceTitle.trim()) throw new TypeError('Anchor fields are required');
    const now = new Date().toISOString();
    const anchor = Object.freeze({ ...input, quotes: Object.freeze([]), context: Object.freeze({ ...input.context }), requirements: Object.freeze(input.requirements.map((item) => Object.freeze({ ...item }))), explorationHistory: Object.freeze([]), createdAt: now, updatedAt: now });
    this.anchors.set(anchor.anchorId, anchor);
    return anchor;
  }

  getAnchor(anchorId: string, userId: string): SharedAnchor | undefined {
    const anchor = this.anchors.get(anchorId);
    if (!anchor || anchor.userId !== userId) return undefined;
    if (anchor.expiresAt && Date.parse(anchor.expiresAt) <= Date.now()) {
      this.anchors.delete(anchorId);
      return undefined;
    }
    return anchor;
  }

  addExploration(anchorId: string, userId: string, href: string): readonly string[] {
    const anchor = this.getAnchor(anchorId, userId);
    if (!anchor) throw new TypeError('Anchor is missing or unauthorized');
    if (!href.startsWith('/')) throw new TypeError('Anchor exploration href must be rooted');
    const history = [...anchor.explorationHistory, href].slice(-50);
    const updated = Object.freeze({ ...anchor, explorationHistory: Object.freeze(history) });
    this.anchors.set(anchorId, updated);
    return updated.explorationHistory;
  }
}
