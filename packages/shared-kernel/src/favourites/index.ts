export const FAVOURITE_ENTITY_TYPES = Object.freeze([
  'institution', 'business', 'provider', 'course', 'scholarship', 'product', 'service', 'event', 'job', 'location',
] as const);

export const FAVOURITE_EVENTS = Object.freeze(['favourites.added', 'favourites.removed', 'favourites.folder.created'] as const);

export const FAVOURITE_API_ROUTE_CONTRACTS = Object.freeze([
  Object.freeze({ method: 'GET', path: '/api/favourites', runtime: 'present-in-memory' }),
  Object.freeze({ method: 'POST', path: '/api/favourites', runtime: 'present-in-memory' }),
  Object.freeze({ method: 'DELETE', path: '/api/favourites/:id', runtime: 'present-in-memory' }),
  Object.freeze({ method: 'PATCH', path: '/api/favourites/:id', runtime: 'present-in-memory' }),
  Object.freeze({ method: 'GET', path: '/api/favourites/folders', runtime: 'present-in-memory' }),
  Object.freeze({ method: 'POST', path: '/api/favourites/folders', runtime: 'present-in-memory' }),
  Object.freeze({ method: 'POST', path: '/api/favourites/:id/folder', runtime: 'present-in-memory' }),
]);

export const FAVOURITE_HOOK_CONTRACTS = Object.freeze({
  useFavourites: 'filters',
  useAddFavourite: 'none',
  useRemoveFavourite: 'none',
  useFavouriteFolders: 'none',
  useReorderFavourites: 'none',
});

export interface FavouriteEvent {
  readonly userId: string;
  readonly type: (typeof FAVOURITE_EVENTS)[number];
  readonly favouriteId?: string;
  readonly folderId?: string;
  readonly occurredAt: string;
}

export interface FavouriteFolder {
  readonly folderId: string;
  readonly userId: string;
  readonly label: string;
  readonly name?: string;
  readonly icon?: string;
  readonly order: number;
}

export interface FavouriteReference {
  readonly favouriteId: string;
  readonly userId: string;
  readonly entityType: string;
  readonly entityId: string;
  readonly category: string;
  readonly savedAt: string;
  readonly customLabel?: string;
  readonly order?: number;
  readonly notes?: string;
  readonly folderId?: string;
  readonly createdAt?: string;
}

export class SharedFavouritesStore {
  private readonly favourites = new Map<string, FavouriteReference>();
  private readonly folders = new Map<string, FavouriteFolder>();
  private readonly events: FavouriteEvent[] = [];

  private recordEvent(event: FavouriteEvent): void {
    this.events.push(Object.freeze(event));
  }

  listEvents(userId: string): readonly (typeof FAVOURITE_EVENTS)[number][] {
    return Object.freeze(this.events.filter((event) => event.userId === userId).map((event) => event.type));
  }

  createFolder(input: FavouriteFolder | { readonly folderId: string; readonly userId: string; readonly name: string; readonly icon?: string; readonly order: number }): FavouriteFolder {
    const name = input.name ?? ('label' in input ? input.label : undefined);
    if (!input.folderId.trim() || !input.userId.trim() || !name?.trim() || !Number.isSafeInteger(input.order) || input.order < 0) throw new TypeError('Favourite folder fields are invalid');
    const folder = Object.freeze({ ...input, label: name, name, icon: input.icon ?? 'folder' });
    this.folders.set(`${input.userId}:${input.folderId}`, folder);
    this.recordEvent({ userId: input.userId, type: 'favourites.folder.created', folderId: input.folderId, occurredAt: new Date().toISOString() });
    return folder;
  }

  createFolderForUser(userId: string, name: string, icon = 'folder', folderId = crypto.randomUUID()): FavouriteFolder {
    return this.createFolder({ folderId, userId, name, icon, order: this.listFolders(userId).length });
  }

  listFolders(userId: string): readonly FavouriteFolder[] {
    return Object.freeze([...this.folders.values()].filter((folder) => folder.userId === userId).sort((left, right) => left.order - right.order));
  }

  save(input: FavouriteReference): FavouriteReference {
    if (!input.favouriteId.trim() || !input.userId.trim() || !input.entityType.trim() || !input.entityId.trim() || !input.category.trim() || (input.order !== undefined && input.order < 0)) throw new TypeError('Favourite fields are required');
    if (!FAVOURITE_ENTITY_TYPES.includes(input.entityType as (typeof FAVOURITE_ENTITY_TYPES)[number])) throw new TypeError('Favourite entity type is invalid');
    if (input.folderId && !this.folders.has(`${input.userId}:${input.folderId}`)) throw new TypeError('Favourite folder is missing or unauthorized');
    const saved = Object.freeze({ ...input, order: input.order ?? Number.MAX_SAFE_INTEGER, createdAt: input.createdAt ?? input.savedAt });
    this.favourites.set(`${input.userId}:${input.favouriteId}`, saved);
    this.recordEvent({ userId: input.userId, type: 'favourites.added', favouriteId: input.favouriteId, occurredAt: input.savedAt });
    return saved;
  }

  remove(userId: string, entityType: string, entityId: string): boolean {
    const item = [...this.favourites.values()].find((favourite) => favourite.userId === userId && favourite.entityType === entityType && favourite.entityId === entityId);
    return item ? this.favourites.delete(`${userId}:${item.favouriteId}`) : false;
  }

  removeFavourite(userId: string, favouriteId: string): boolean {
    const item = this.favourites.get(`${userId}:${favouriteId}`);
    if (!item) return false;
    this.favourites.delete(`${userId}:${item.favouriteId}`);
    this.recordEvent({ userId, type: 'favourites.removed', favouriteId, occurredAt: new Date().toISOString() });
    return true;
  }

  addFavourite(userId: string, entityType: string, entityId: string, options: { readonly favouriteId?: string; readonly category: string; readonly customLabel?: string; readonly notes?: string; readonly order?: number; readonly folderId?: string }, savedAt = new Date().toISOString()): FavouriteReference {
    const { favouriteId: suppliedFavouriteId, category, ...details } = options;
    const favouriteId = suppliedFavouriteId ?? crypto.randomUUID();
    return this.save({ favouriteId, userId, entityType, entityId, category, savedAt, ...details });
  }

  list(userId: string, query = '', category?: string): readonly FavouriteReference[] {
    return this.listFavourites(userId, { query, ...(category ? { category } : {}) });
  }

  listFavourites(userId: string, filters: { readonly query?: string; readonly category?: string; readonly entityType?: string; readonly folderId?: string } = {}): readonly FavouriteReference[] {
    if (!userId.trim()) throw new TypeError('Favourite owner is required');
    const normalized = (filters.query ?? '').trim().toLowerCase();
    return Object.freeze([...this.favourites.values()].filter((item) =>
      item.userId === userId && (!filters.category || item.category === filters.category)
      && (!filters.entityType || item.entityType === filters.entityType)
      && (!filters.folderId || item.folderId === filters.folderId)
      && (!normalized || `${item.customLabel ?? ''} ${item.notes ?? ''} ${item.category} ${item.entityId}`.toLowerCase().includes(normalized)))
      .sort((left, right) => (left.order ?? 0) - (right.order ?? 0)));
  }

  searchFavourites(userId: string, query: string): readonly FavouriteReference[] {
    return this.listFavourites(userId, { query });
  }

  reorderFavourites(userId: string, favouriteIds: readonly string[]): readonly FavouriteReference[] {
    if (!userId.trim()) throw new TypeError('Favourite owner is required');
    const current = this.listFavourites(userId);
    const currentIds = current.map((item) => item.favouriteId);
    if (new Set(favouriteIds).size !== favouriteIds.length || favouriteIds.length !== currentIds.length || currentIds.some((id) => !favouriteIds.includes(id))) {
      throw new TypeError('Favourite reorder must include every unique favourite exactly once');
    }
    favouriteIds.forEach((favouriteId, order) => {
      const item = this.favourites.get(`${userId}:${favouriteId}`);
      if (item) this.favourites.set(`${userId}:${favouriteId}`, Object.freeze({ ...item, order }));
    });
    return this.listFavourites(userId);
  }

  addToFolder(userId: string, favouriteId: string, folderId: string): FavouriteReference {
    const item = this.favourites.get(`${userId}:${favouriteId}`);
    const folder = this.folders.get(`${userId}:${folderId}`);
    if (!item || !folder) throw new TypeError('Favourite or folder is missing or unauthorized');
    const updated = Object.freeze({ ...item, folderId });
    this.favourites.set(`${userId}:${favouriteId}`, updated);
    return updated;
  }

  updateFavourite(userId: string, favouriteId: string, changes: { readonly notes?: string; readonly customLabel?: string; readonly order?: number }): FavouriteReference {
    const item = this.favourites.get(`${userId}:${favouriteId}`);
    if (!item) throw new TypeError('Favourite is missing or unauthorized');
    if (changes.order !== undefined && (!Number.isSafeInteger(changes.order) || changes.order < 0)) throw new TypeError('Favourite order must be a non-negative integer');
    const updated = Object.freeze({ ...item, ...changes });
    this.favourites.set(`${userId}:${favouriteId}`, updated);
    return updated;
  }

  listGroupedByCategory(userId: string): Readonly<Record<string, readonly FavouriteReference[]>> {
    const groups: Record<string, FavouriteReference[]> = {};
    for (const favourite of this.listFavourites(userId)) (groups[favourite.category] ??= []).push(favourite);
    return Object.freeze(Object.fromEntries(Object.entries(groups).map(([category, items]) => [category, Object.freeze(items)])));
  }
}
