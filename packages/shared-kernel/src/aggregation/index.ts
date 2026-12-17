export type DirectorySort = 'relevance' | 'distance' | 'rating' | 'price' | 'name';

export interface DirectoryEntity {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly location: string;
  readonly country?: string;
  readonly countryCode?: string;
  readonly region?: string;
  readonly landmark?: string;
  readonly latitude?: number;
  readonly longitude?: number;
  readonly rating: number;
  readonly price?: number;
  readonly currency?: string;
  readonly specialties: readonly string[];
  readonly availability: 'available' | 'limited' | 'unavailable';
  readonly verification: 'verified' | 'unverified';
  readonly distanceKm?: number;
  readonly attributes?: Readonly<Record<string, unknown>>;
}

export interface DirectoryFilters {
  readonly category?: string;
  readonly location?: string;
  readonly country?: string;
  readonly countryCode?: string;
  readonly region?: string;
  readonly landmark?: string;
  readonly specialty?: string;
  readonly specialties?: readonly string[];
  readonly currency?: string;
  readonly minimumRating?: number;
  readonly minimumPrice?: number;
  readonly maximumPrice?: number;
  readonly availability?: DirectoryEntity['availability'];
  readonly verification?: DirectoryEntity['verification'];
  readonly sort?: DirectorySort;
}

export class OneDirectory {
  private readonly entities = new Map<string, DirectoryEntity>();

  register(entity: DirectoryEntity): DirectoryEntity {
    if (!entity.id.trim() || !entity.name.trim() || !entity.category.trim()) {
      throw new TypeError('Directory entity id, name and category are required');
    }
    if (!Number.isFinite(entity.rating) || entity.rating < 0 || entity.rating > 5) {
      throw new TypeError('Directory rating must be between 0 and 5');
    }
    if (entity.price !== undefined && (!Number.isFinite(entity.price) || entity.price < 0)) {
      throw new TypeError('Directory price must be a non-negative number');
    }
    if (entity.price !== undefined && (!entity.currency || !/^[A-Z]{3}$/.test(entity.currency))) {
      throw new TypeError('Directory prices require a three-letter currency code');
    }
    if ((entity.latitude === undefined) !== (entity.longitude === undefined) ||
      (entity.latitude !== undefined && (!Number.isFinite(entity.latitude) || entity.latitude < -90 || entity.latitude > 90)) ||
      (entity.longitude !== undefined && (!Number.isFinite(entity.longitude) || entity.longitude < -180 || entity.longitude > 180))) {
      throw new TypeError('Directory coordinates must include a valid latitude and longitude');
    }
    const saved = Object.freeze({
      ...entity,
      specialties: Object.freeze([...entity.specialties]),
      ...(entity.attributes ? { attributes: Object.freeze({ ...entity.attributes }) } : {}),
    });
    this.entities.set(entity.id, saved);
    return saved;
  }

  search(filters: DirectoryFilters = {}): readonly DirectoryEntity[] {
    if (filters.minimumRating !== undefined && (!Number.isFinite(filters.minimumRating) || filters.minimumRating < 0 || filters.minimumRating > 5)) {
      throw new RangeError('Minimum rating must be between 0 and 5');
    }
    if (filters.minimumPrice !== undefined && (!Number.isFinite(filters.minimumPrice) || filters.minimumPrice < 0)) {
      throw new RangeError('Minimum price must be a non-negative number');
    }
    if (filters.maximumPrice !== undefined && (!Number.isFinite(filters.maximumPrice) || filters.maximumPrice < 0)) {
      throw new RangeError('Maximum price must be a non-negative number');
    }
    if (filters.minimumPrice !== undefined && filters.maximumPrice !== undefined && filters.minimumPrice > filters.maximumPrice) {
      throw new RangeError('Minimum price cannot exceed maximum price');
    }

    const category = filters.category?.trim().toLowerCase();
    const location = filters.location?.trim().toLowerCase();
    const country = filters.country?.trim().toLowerCase();
    const countryCode = filters.countryCode?.trim().toLowerCase();
    const region = filters.region?.trim().toLowerCase();
    const landmark = filters.landmark?.trim().toLowerCase();
    const specialties = [filters.specialty, ...(filters.specialties ?? [])]
      .filter((value): value is string => value !== undefined && value.trim().length > 0)
      .map((value) => value.trim().toLowerCase());
    const currency = filters.currency?.trim().toUpperCase();
    const results = [...this.entities.values()].filter((entity) => {
      if (category && entity.category.toLowerCase() !== category) return false;
      if (location && !entity.location.toLowerCase().includes(location)) return false;
      if (country && !entity.country?.toLowerCase().includes(country)) return false;
      if (countryCode && entity.countryCode?.toLowerCase() !== countryCode) return false;
      if (region && !entity.region?.toLowerCase().includes(region)) return false;
      if (landmark && !entity.landmark?.toLowerCase().includes(landmark)) return false;
      if (specialties.some((specialty) => !entity.specialties.some((value) => value.toLowerCase().includes(specialty)))) return false;
      if (currency && entity.currency?.toUpperCase() !== currency) return false;
      if (filters.minimumRating !== undefined && entity.rating < filters.minimumRating) return false;
      if (filters.minimumPrice !== undefined && (entity.price === undefined || entity.price < filters.minimumPrice)) return false;
      if (filters.maximumPrice !== undefined && (entity.price === undefined || entity.price > filters.maximumPrice)) return false;
      if (filters.availability && entity.availability !== filters.availability) return false;
      if (filters.verification && entity.verification !== filters.verification) return false;
      return true;
    });

    const sort = filters.sort ?? 'relevance';
    const pricedCurrencies = new Set(results
      .filter((entity) => entity.price !== undefined)
      .map((entity) => entity.currency?.toUpperCase())
      .filter((value): value is string => value !== undefined));
    if ((filters.minimumPrice !== undefined || filters.maximumPrice !== undefined || sort === 'price') &&
      pricedCurrencies.size > 1 && !currency) {
      throw new RangeError('A currency filter is required to compare prices across currencies');
    }

    return Object.freeze([...results].sort((left, right) => {
      if (sort === 'rating') return right.rating - left.rating;
      if (sort === 'distance') return (left.distanceKm ?? Number.MAX_SAFE_INTEGER) - (right.distanceKm ?? Number.MAX_SAFE_INTEGER);
      if (sort === 'price') return (left.price ?? Number.MAX_SAFE_INTEGER) - (right.price ?? Number.MAX_SAFE_INTEGER);
      if (sort === 'name') return left.name.localeCompare(right.name);
      return right.verification.localeCompare(left.verification) || right.rating - left.rating;
    }));
  }

  compare(ids: readonly string[]): readonly DirectoryEntity[] {
    if (ids.length < 2 || ids.length > 4) throw new RangeError('Directory comparison requires between 2 and 4 entities');
    if (new Set(ids).size !== ids.length) throw new TypeError('Directory comparison requires distinct entities');
    const entities = ids.map((id) => this.entities.get(id)).filter((entity): entity is DirectoryEntity => entity !== undefined);
    if (entities.length !== ids.length) throw new TypeError('One or more directory entities are missing');
    return Object.freeze(entities);
  }

  bestOf(
    category: string,
    limit = 10,
    filters: Pick<DirectoryFilters, 'country' | 'region'> = {},
  ): readonly DirectoryEntity[] {
    if (!Number.isInteger(limit) || limit < 1) throw new RangeError('Best-of limit must be a positive integer');
    return this.search({ ...filters, category, sort: 'rating', verification: 'verified' }).slice(0, limit);
  }
}

export interface DirectoryAggregationIntent {
  readonly category: string;
  readonly searchQuery: string;
  readonly filters: DirectoryFilters;
  readonly bestOf: boolean;
  readonly limit?: number;
}

export function parseDirectoryAggregationIntent(query: string): DirectoryAggregationIntent | null {
  const normalized = query.trim().toLowerCase();
  const topCount = normalized.match(/\btop\s+(\d+)\b/);
  const bestOf = /\bbest\b/.test(normalized) || topCount !== null;
  if (!normalized || (!bestOf && !/\b(?:all|every|list)\b/.test(normalized))) return null;
  const limit = topCount ? Number(topCount[1]) : 10;
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 50) return null;

  const category = /\bbanks?\b/.test(normalized)
    ? 'bank'
    : /\buniversit(?:y|ies)\b/.test(normalized)
      ? 'university'
      : /\bhospitals?\b/.test(normalized)
        ? 'hospital'
        : null;
  if (!category) return null;

  const specialties = ['cardiology', 'phd', 'ai'].filter((specialty) => new RegExp(`\\b${specialty}\\b`, 'i').test(query));
  const near = query.match(/\bnear\s+(.+)$/i)?.[1]?.trim();
  const searchQuery = normalized
    .replace(/\b(?:all|every|list|best|top\s+\d+|in|with|near|banks?|universit(?:y|ies)|hospitals?)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const filters: DirectoryFilters = {
    category,
    ...(normalized.includes('kenya') ? { country: 'Kenya' } : {}),
    ...(normalized.includes('east africa') ? { region: 'East Africa' } : {}),
    ...(normalized.includes('nairobi') ? { region: 'Nairobi' } : {}),
    ...(specialties.length > 0 ? { specialties } : {}),
    ...(near ? { landmark: near } : {}),
    sort: 'name',
  };
  return Object.freeze({
    category,
    searchQuery,
    filters: Object.freeze(filters),
    bestOf,
    ...(bestOf ? { limit } : {}),
  });
}
