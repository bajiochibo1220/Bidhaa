export type SearchEntityType = 'user' | 'business' | 'product' | 'service' | 'job' | 'course' | 'event' | 'property' | 'article' | 'video' | 'post' | 'scholarship' | 'attachment' | 'produce' | 'equipment';
export type SearchVisibility = 'public' | 'authenticated' | 'authorized';

export interface UniversalSearchEntity {
  readonly entityId: string;
  readonly type: SearchEntityType;
  readonly title: string;
  readonly description: string;
  readonly category: string;
  readonly keywords?: readonly string[];
  readonly synonyms?: readonly string[];
  readonly location?: { readonly country?: string; readonly region?: string; readonly landmark?: string; readonly latitude?: number; readonly longitude?: number };
  readonly locationText?: string;
  readonly rating?: number;
  readonly price?: { readonly currency: string; readonly amount: number };
  readonly imageUrl?: string;
  readonly extras?: Readonly<Record<string, unknown>>;
  readonly verified: boolean;
  readonly publishedAt: string;
  readonly createdAt?: string;
  readonly updatedAt?: string;
  readonly visibility: SearchVisibility;
  readonly searchableText: string;
}

export interface SearchQuery {
  readonly query: string;
  readonly category?: string;
  readonly aggregation?: boolean;
  readonly type?: SearchEntityType;
  readonly country?: string;
  readonly region?: string;
  readonly locationText?: string;
  readonly nearLandmark?: string;
  readonly requesterSubjectId?: string;
  readonly limit?: number;
}

export interface SearchResult {
  readonly entity: UniversalSearchEntity;
  readonly score: number;
  readonly explanation: readonly string[];
}

export interface SearchProviderAdapter {
  index(entity: UniversalSearchEntity): Promise<{ status: 'indexed' | 'unconfigured' | 'failed'; error?: string }>;
  search(query: SearchQuery): Promise<{ status: 'completed' | 'unconfigured' | 'failed'; results: readonly SearchResult[] }>;
  send?(entity: UniversalSearchEntity): Promise<{ status: 'sent' | 'unconfigured' | 'failed'; error?: string }>;
  update?(entity: UniversalSearchEntity): Promise<{ status: 'updated' | 'unconfigured' | 'failed'; error?: string }>;
  delete?(entityId: string, type: SearchEntityType): Promise<{ status: 'deleted' | 'unconfigured' | 'failed'; error?: string }>;
  verify?(entityId: string, type: SearchEntityType): Promise<{ status: 'verified' | 'missing' | 'unconfigured' | 'failed'; error?: string }>;
}

export type SearchLifecycleStatus = 'indexed' | 'updated' | 'removed' | 'reindexed' | 'verified' | 'missing' | 'unconfigured' | 'failed' | 'skipped';

export interface SearchLifecycleResult {
  readonly status: SearchLifecycleStatus;
  readonly attempts: number;
  readonly entityId?: string;
  readonly type?: SearchEntityType;
  readonly error?: string;
}

export class UnconfiguredSearchProviderAdapter implements SearchProviderAdapter {
  async index(_entity: UniversalSearchEntity): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }
  async search(_query: SearchQuery): Promise<{ status: 'unconfigured'; results: readonly SearchResult[] }> {
    return { status: 'unconfigured', results: Object.freeze([]) };
  }
  async send(_entity: UniversalSearchEntity): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }
  async update(_entity: UniversalSearchEntity): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }
  async delete(_entityId: string, _type: SearchEntityType): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }
  async verify(_entityId: string, _type: SearchEntityType): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }
}

export class SharedSearchStore {
  private readonly entities = new Map<string, UniversalSearchEntity>();
  private readonly provider: SearchProviderAdapter;
  private readonly maxAttempts: number;
  private readonly successfulOperations = new Map<string, SearchLifecycleStatus>();

  constructor(options: SearchProviderAdapter | { readonly provider?: SearchProviderAdapter; readonly maxAttempts?: number } = {}) {
    if ('index' in options || 'search' in options || 'send' in options || 'update' in options || 'delete' in options || 'verify' in options) {
      this.provider = options as SearchProviderAdapter;
      this.maxAttempts = 2;
    } else {
      const configured = options as { readonly provider?: SearchProviderAdapter; readonly maxAttempts?: number };
      this.provider = configured.provider ?? new UnconfiguredSearchProviderAdapter();
      this.maxAttempts = configured.maxAttempts === undefined ? 2 : configured.maxAttempts;
      if (!Number.isSafeInteger(this.maxAttempts) || this.maxAttempts < 1 || this.maxAttempts > 5) {
        throw new TypeError('Search provider retry attempts must be between 1 and 5');
      }
    }
  }

  indexEntity(input: UniversalSearchEntity): UniversalSearchEntity {
    if (!input.entityId.trim() || !input.title.trim() || !input.category.trim() || !input.searchableText.trim()) {
      throw new TypeError('Search entity id, title, category and searchable text are required');
    }
    if (input.rating !== undefined && (input.rating < 0 || input.rating > 5)) {
      throw new TypeError('Search rating must be between 0 and 5');
    }
    if (input.price !== undefined && (!input.price.currency.trim() || !Number.isFinite(input.price.amount) || input.price.amount < 0)) {
      throw new TypeError('Search price currency and amount are required');
    }
    const entity: UniversalSearchEntity = Object.freeze({
      ...input,
      ...(input.location !== undefined ? { location: Object.freeze({ ...input.location }) } : {}),
      ...(input.keywords !== undefined ? { keywords: Object.freeze([...input.keywords]) } : {}),
      ...(input.synonyms !== undefined ? { synonyms: Object.freeze([...input.synonyms]) } : {}),
      ...(input.extras !== undefined ? { extras: Object.freeze({ ...input.extras }) } : {}),
      ...(input.price !== undefined ? { price: Object.freeze({ ...input.price }) } : {}),
    });
    this.entities.set(input.entityId, entity);
    return entity;
  }

  private async retryOperation<T extends { readonly status: string; readonly error?: string }>(
    operationKey: string,
    operation: () => Promise<T>,
  ): Promise<{ readonly status: T['status'] | 'failed'; readonly attempts: number; readonly error?: string }> {
    if (this.successfulOperations.has(operationKey)) {
      return Object.freeze({ status: this.successfulOperations.get(operationKey) as T['status'], attempts: 0 });
    }

    let lastError: string | undefined;
    for (let attempt = 1; attempt <= this.maxAttempts; attempt++) {
      try {
        const result = await operation();
        if (result.status === 'unconfigured') return Object.freeze({ status: 'unconfigured' as const, attempts: attempt });
        if (result.status === 'failed') {
          lastError = result.error ?? 'Search provider operation failed';
          continue;
        }
        return Object.freeze({ status: result.status, attempts: attempt });
      } catch (error) {
        lastError = error instanceof Error ? error.message : 'Search provider operation failed';
      }
    }
    return Object.freeze({ status: 'failed' as const, attempts: this.maxAttempts, ...(lastError ? { error: lastError } : {}) });
  }

  async sendEntity(entityId: string): Promise<SearchLifecycleResult> {
    const entity = this.entities.get(entityId);
    if (!entity) return Object.freeze({ status: 'missing', attempts: 0, entityId });
    if (entity.visibility !== 'public') return Object.freeze({ status: 'skipped', attempts: 0, entityId, type: entity.type });

    const operationKey = `send:${entityId}:${entity.type}:${entity.updatedAt ?? entity.publishedAt}`;
    if (!this.provider.send && !this.provider.index) {
      return Object.freeze({ status: 'unconfigured', attempts: 0, entityId, type: entity.type });
    }
    const result = await this.retryOperation(operationKey, async () => {
      if (this.provider.send) return this.provider.send(entity);
      const legacy = await this.provider.index(entity);
      return { status: legacy.status === 'indexed' ? 'sent' as const : legacy.status, ...(legacy.error ? { error: legacy.error } : {}) };
    });
    if (result.status === 'unconfigured' || result.status === 'failed') {
      return Object.freeze({ status: result.status, attempts: result.attempts, entityId, type: entity.type, ...(result.error ? { error: result.error } : {}) });
    }
    this.successfulOperations.set(operationKey, 'indexed');
    return Object.freeze({ status: 'indexed', attempts: result.attempts, entityId, type: entity.type });
  }

  async indexEntityWithProvider(input: UniversalSearchEntity): Promise<SearchLifecycleResult> {
    const entity = this.indexEntity(input);
    const existing = this.successfulOperations.has(`send:${entity.entityId}:${entity.type}:${input.updatedAt ?? input.publishedAt}`);
    if (existing) return Object.freeze({ status: 'indexed', attempts: 0, entityId: entity.entityId, type: entity.type });
    return this.sendEntity(entity.entityId);
  }

  async updateEntity(input: UniversalSearchEntity): Promise<SearchLifecycleResult> {
    const previous = this.entities.get(input.entityId);
    if (!previous) throw new TypeError('Search entity does not exist');
    if (previous.type !== input.type) throw new TypeError('Search entity type cannot change during update');

    const entity = this.indexEntity(input);
    if (entity.visibility !== 'public') {
      if (previous.visibility === 'public') return this.removeEntity(entity.entityId, entity.type);
      return Object.freeze({ status: 'skipped', attempts: 0, entityId: entity.entityId, type: entity.type });
    }

    const operationKey = `update:${entity.entityId}:${entity.type}:${entity.updatedAt ?? entity.publishedAt}`;
    if (!this.provider.update) {
      return Object.freeze({ status: 'unconfigured', attempts: 0, entityId: entity.entityId, type: entity.type });
    }
    const result = await this.retryOperation(operationKey, () => this.provider.update!(entity));
    if (result.status === 'unconfigured' || result.status === 'failed') {
      return Object.freeze({ status: result.status, attempts: result.attempts, entityId: entity.entityId, type: entity.type, ...(result.error ? { error: result.error } : {}) });
    }
    this.successfulOperations.set(operationKey, 'updated');
    this.successfulOperations.delete(`send:${entity.entityId}:${entity.type}:${previous.updatedAt ?? previous.publishedAt}`);
    return Object.freeze({ status: 'updated', attempts: result.attempts, entityId: entity.entityId, type: entity.type });
  }

  async removeEntity(entityId: string, type: SearchEntityType): Promise<SearchLifecycleResult> {
    if (!entityId.trim()) throw new TypeError('Search entity id is required');
    const previous = this.entities.get(entityId);
    if (previous && previous.type !== type) throw new TypeError('Search entity type does not match');

    this.entities.delete(entityId);
    const operationKey = `delete:${entityId}:${type}`;
    if (!this.provider.delete) {
      return Object.freeze({ status: 'unconfigured', attempts: 0, entityId, type });
    }
    const result = await this.retryOperation(operationKey, () => this.provider.delete!(entityId, type));
    if (result.status === 'unconfigured' || result.status === 'failed') {
      return Object.freeze({ status: result.status, attempts: result.attempts, entityId, type, ...(result.error ? { error: result.error } : {}) });
    }
    this.successfulOperations.set(operationKey, 'removed');
    return Object.freeze({ status: 'removed', attempts: result.attempts, entityId, type });
  }

  async reindexAll(): Promise<Readonly<{ readonly status: 'reindexed' | 'unconfigured' | 'failed'; readonly attempts: number; readonly count: number; readonly results: readonly SearchLifecycleResult[] }>> {
    const publicEntities = [...this.entities.values()].filter((entity) => entity.visibility === 'public');
    const results: SearchLifecycleResult[] = [];
    let failed = false;
    let unconfigured = false;
    let attempts = 0;
    for (const entity of publicEntities) {
      const result = await this.sendEntity(entity.entityId);
      results.push(result);
      attempts = Math.max(attempts, result.attempts);
      if (result.status === 'failed') failed = true;
      if (result.status === 'unconfigured') unconfigured = true;
    }
    const status = failed ? 'failed' : unconfigured ? 'unconfigured' : 'reindexed';
    return Object.freeze({ status, attempts, count: publicEntities.length, results: Object.freeze(results) });
  }

  async verifyEntity(entityId: string, type: SearchEntityType): Promise<SearchLifecycleResult> {
    const entity = this.entities.get(entityId);
    if (!entity) return Object.freeze({ status: 'missing', attempts: 0, entityId, type });
    if (entity.type !== type) throw new TypeError('Search entity type does not match');
    if (entity.visibility !== 'public') return Object.freeze({ status: 'skipped', attempts: 0, entityId, type });
    if (!this.provider.verify) return Object.freeze({ status: 'unconfigured', attempts: 0, entityId, type });

    const operationKey = `verify:${entityId}:${type}`;
    const result = await this.retryOperation(operationKey, () => this.provider.verify!(entityId, type));
    if (result.status === 'missing' || result.status === 'verified') {
      if (result.status === 'verified') this.successfulOperations.set(operationKey, 'verified');
      return Object.freeze({ status: result.status, attempts: result.attempts, entityId, type });
    }
    return Object.freeze({ status: result.status, attempts: result.attempts, entityId, type, ...(result.error ? { error: result.error } : {}) });
  }

  getEntity(entityId: string, requesterSubjectId?: string): UniversalSearchEntity | undefined {
    const entity = this.entities.get(entityId);
    if (!entity) return undefined;
    if (entity.visibility === 'authenticated' && !requesterSubjectId) return undefined;
    if (entity.visibility === 'authorized' && !requesterSubjectId) return undefined;
    return entity;
  }

  private normalizeToken(term: string): string {
    return term.length > 3 && term.endsWith('s') ? term.slice(0, -1) : term;
  }

  private levenshtein(left: string, right: string): number {
    const rows = left.length + 1;
    const columns = right.length + 1;
    const matrix = Array.from({ length: rows }, () => Array<number>(columns).fill(0));
    for (let row = 0; row < rows; row++) matrix[row]![0] = row;
    for (let column = 0; column < columns; column++) matrix[0]![column] = column;
    for (let row = 1; row < rows; row++) {
      for (let column = 1; column < columns; column++) {
        const substitution = matrix[row - 1]![column - 1]! + (left[row - 1] === right[column - 1] ? 0 : 1);
        matrix[row]![column] = Math.min(matrix[row - 1]![column]! + 1, matrix[row]![column - 1]! + 1, substitution);
      }
    }
    return matrix[left.length]![right.length]!;
  }

  private fuzzyTermMatchesEntity(term: string, entity: UniversalSearchEntity): boolean {
    const normalized = this.normalizeToken(term);
    const candidates = [entity.title, entity.description, entity.searchableText, ...(entity.keywords ?? []), ...(entity.synonyms ?? []), entity.locationText ?? '', entity.location?.country ?? '', entity.location?.region ?? '', entity.location?.landmark ?? '']
      .join(' ').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    return candidates.some((candidate) => {
      const normalizedCandidate = this.normalizeToken(candidate);
      const maxDistance = normalized.length >= 8 ? 2 : 1;
      if (Math.abs(normalized.length - normalizedCandidate.length) > maxDistance) return false;
      if (this.levenshtein(normalized, normalizedCandidate) <= maxDistance) return true;
      if (normalized.length === normalizedCandidate.length) {
        for (let index = 0; index < normalized.length - 1; index++) {
          if (normalized[index] === normalizedCandidate[index + 1] && normalized[index + 1] === normalizedCandidate[index]) {
            const swapped = normalized.slice(0, index) + normalized[index + 1] + normalized[index] + normalized.slice(index + 2);
            if (swapped === normalizedCandidate) return true;
          }
        }
      }
      return false;
    });
  }

  private termMatchesEntity(term: string, entity: UniversalSearchEntity): boolean {
    if (this.fuzzyTermMatchesEntity(term, entity)) return true;
    const normalized = this.normalizeToken(term);
    const exactText = [entity.title, entity.description, entity.searchableText, ...(entity.keywords ?? []), ...(entity.synonyms ?? []), entity.locationText ?? '', entity.location?.country ?? '', entity.location?.region ?? '', entity.location?.landmark ?? ''].join(' ').toLowerCase();
    return exactText.split(/[^a-z0-9]+/).some((candidate) => this.normalizeToken(candidate) === normalized);
  }

  autocomplete(prefix: string, category?: string): readonly string[] {
    if (!prefix.trim()) return Object.freeze([]);
    const needle = prefix.toLowerCase();
    const titles = [...new Set([...this.entities.values()].filter((entity) => (!category || entity.category === category)).flatMap((entity) => [entity.title]).filter((title) => title.toLowerCase().includes(needle)))];
    return Object.freeze(titles);
  }

  discoverAcrossCategories(query: Omit<SearchQuery, 'category'>, now = new Date()): readonly SearchResult[] {
    return this.search(query, now);
  }

  search(query: SearchQuery, now = new Date()): readonly SearchResult[] {
    if (!query.query.trim() && !query.aggregation) throw new TypeError('Search query is required');
    if (query.aggregation && !query.category) throw new TypeError('Aggregation search requires a category');
    const stopWords = new Set(['all', 'in', 'for', 'the', 'a', 'an', 'at', 'of', 'to']);
    const terms = query.query.toLowerCase().split(/[^a-z0-9]+/).filter((term) => term && !stopWords.has(term));
    const limit = query.limit ?? 20;
    if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) throw new TypeError('Search limit must be between 1 and 100');

    const results = [...this.entities.values()].filter((entity) => {
      if (query.category && entity.category !== query.category) return false;
      if (query.type && entity.type !== query.type) return false;
      if (query.country && entity.location?.country?.toLowerCase() !== query.country.toLowerCase()) return false;
      if (query.region && entity.location?.region?.toLowerCase() !== query.region.toLowerCase()) return false;
      if (query.locationText && !entity.locationText?.toLowerCase().includes(query.locationText.toLowerCase())) return false;
      if (entity.visibility === 'authenticated' && !query.requesterSubjectId) return false;
      if (entity.visibility === 'authorized' && !query.requesterSubjectId) return false;
      return terms.every((term) => this.termMatchesEntity(term, entity));
    }).map((entity) => {
      const explanations: string[] = [];
      let score = 0;
      for (const term of terms) {
        if (entity.title.toLowerCase().includes(term)) { score += 40; explanations.push(`title match: ${term}`); }
        if (entity.description.toLowerCase().includes(term)) { score += 20; explanations.push(`description match: ${term}`); }
        if (entity.searchableText.toLowerCase().includes(term) || this.fuzzyTermMatchesEntity(term, entity)) {
          score += 10;
          if (!entity.searchableText.toLowerCase().includes(term) && this.fuzzyTermMatchesEntity(term, entity)) {
            explanations.push(`typo-tolerant match: ${term}`);
          }
        }
        if ((entity.keywords ?? []).some((keyword) => keyword.toLowerCase().includes(term))) { score += 12; explanations.push(`keyword match: ${term}`); }
        if ((entity.synonyms ?? []).some((synonym) => synonym.toLowerCase().includes(term))) { score += 18; explanations.push(`synonym match: ${term}`); }
      }
      if (entity.verified) { score += 15; explanations.push('verified'); }
      if (entity.rating !== undefined) { score += Math.round(entity.rating * 2); explanations.push(`rating: ${entity.rating}`); }
      if (query.nearLandmark && entity.location?.landmark?.toLowerCase() === query.nearLandmark.toLowerCase()) { score += 25; explanations.push(`near landmark: ${query.nearLandmark}`); }
      const publishedAgeDays = Math.max(0, (now.getTime() - Date.parse(entity.publishedAt)) / 86400000);
      if (Number.isFinite(publishedAgeDays)) { score += Math.max(0, 10 - Math.floor(publishedAgeDays / 30)); explanations.push('recency considered'); }
      return { entity, score, explanation: Object.freeze(explanations) };
    }).sort(query.aggregation
      ? (left, right) => left.entity.title.localeCompare(right.entity.title)
      : (left, right) => right.score - left.score);

    return Object.freeze(query.aggregation ? results : results.slice(0, limit));
  }
}

