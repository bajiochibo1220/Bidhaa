export type AdministrativeAreaLevel = 'continent' | 'region' | 'country' | 'state' | 'sub_county' | 'ward' | 'city' | 'neighborhood' | 'street' | 'building';
export type AdministrativeAreaType = AdministrativeAreaLevel;
export type LandmarkType = 'commercial' | 'transport' | 'market' | 'government' | 'education' | 'health' | 'religious' | 'residential' | 'industrial' | 'natural' | 'financial' | 'other';
export type LocationPrecision = 'exact' | 'approximate' | 'landmark' | 'hidden';
export type LocationRole = 'location_viewer' | 'location_editor' | 'location_admin' | 'super_admin';

export interface AdministrativeArea {
  readonly areaId: string;
  readonly name: string;
  readonly code?: string;
  readonly level: AdministrativeAreaLevel;
  readonly type?: AdministrativeAreaType;
  readonly parentAreaId?: string;
  readonly latitude?: number;
  readonly longitude?: number;
  readonly timezone?: string;
}

export interface Landmark {
  readonly landmarkId: string;
  readonly name: string;
  readonly aliases: readonly string[];
  readonly type: LandmarkType;
  readonly latitude: number;
  readonly longitude: number;
  readonly radiusMeters: number;
  readonly parentAreaId?: string;
  readonly popularity: number;
  readonly verified: boolean;
  readonly createdBy?: string;
}

export interface EntityLocation {
  readonly locationId?: string;
  readonly entityType?: string;
  readonly entityId: string;
  readonly ownerSubjectId?: string;
  readonly administrativeAreaIds: readonly string[];
  readonly administrativeChain?: readonly string[];
  readonly latitude?: number;
  readonly longitude?: number;
  readonly plusCode?: string;
  readonly what3words?: string;
  readonly directions?: string;
  readonly directionsText?: string;
  readonly directionsVideoUrl?: string;
  readonly directionsImages?: readonly string[];
  readonly accessibilityNotes?: string;
  readonly parkingInfo?: string;
  readonly publicTransportInfo?: string;
  readonly precision?: LocationPrecision;
  readonly publiclyApproximate?: boolean;
  readonly serviceAreas?: readonly ServiceArea[];
}

export interface EntityLandmark {
  readonly entityId: string;
  readonly landmarkId: string;
  readonly relation: 'near' | 'opposite' | 'behind' | 'inside';
  readonly distanceMeters?: number;
  readonly direction?: string;
  readonly description?: string;
  readonly isPrimary?: boolean;
  readonly priority?: number;
}

export interface ServiceArea {
  readonly areaId: string;
  readonly level: 'primary' | 'secondary' | 'tertiary';
  readonly radiusMeters: number;
  readonly isPrimary: boolean;
}

export interface AdministrativeAreaLookup {
  readonly name?: string;
  readonly code?: string;
  readonly level?: AdministrativeAreaLevel;
  readonly parentAreaId?: string;
}

export interface LandmarkLookup {
  readonly name?: string;
  readonly type?: LandmarkType;
  readonly areaId?: string;
  readonly verifiedOnly?: boolean;
}

export interface EntityLandmarkFilter {
  readonly relation?: EntityLandmark['relation'];
  readonly type?: LandmarkType;
  readonly maxDistanceMeters?: number;
}

export interface GeolocationActivationRequest {
  readonly consent: boolean;
  readonly fallbackToIp?: boolean;
  readonly latitude?: number;
  readonly longitude?: number;
}

export interface MapSearchRequest {
  readonly latitude: number;
  readonly longitude: number;
  readonly radiusMeters: number;
  readonly category?: LandmarkType;
  readonly type?: LandmarkType;
  readonly drawArea?: readonly (readonly [number, number])[];
}

export interface DirectionsRequest {
  readonly latitude: number;
  readonly longitude: number;
  readonly destinationEntityId: string;
}

export interface GeolocationAdapter {
  activate(request: GeolocationActivationRequest): Promise<{ readonly status: 'activated'; readonly latitude: number; readonly longitude: number } | { readonly status: 'consent_required' } | { readonly status: 'unconfigured' }>;
}

export interface MapAdapter {
  search(request: MapSearchRequest): Promise<{ readonly status: 'resolved'; readonly locations: readonly GeocodedLocation[] } | { readonly status: 'unconfigured'; readonly locations: readonly never[] } | { readonly status: 'failed'; readonly error: string }>;
}

export interface DirectionsAdapter {
  route(request: DirectionsRequest): Promise<{ readonly status: 'resolved'; readonly route: { readonly alternatives: readonly unknown[] } } | { readonly status: 'unconfigured' } | { readonly status: 'failed'; readonly error: string }>;
}

export interface LocationAccessContext {
  readonly requesterSubjectId?: string;
  readonly roles?: readonly LocationRole[];
}

export type EntityLocationView =
  | { readonly status: 'visible'; readonly location: EntityLocation }
  | { readonly status: 'missing' }
  | { readonly status: 'unauthorized' };

export interface GeocodingRequest {
  readonly query: string;
  readonly countryCode?: string;
  readonly administrativeAreaId?: string;
}

export interface GeocodedLocation {
  readonly latitude: number;
  readonly longitude: number;
  readonly displayName: string;
  readonly administrativeAreaIds: readonly string[];
  readonly plusCode?: string;
  readonly what3words?: string;
}

export interface GeocodingAdapter {
  geocode(request: GeocodingRequest): Promise<{ readonly status: 'resolved'; readonly locations: readonly GeocodedLocation[] } | { readonly status: 'missing'; readonly locations: readonly never[] } | { readonly status: 'unconfigured'; readonly locations: readonly never[] } | { readonly status: 'failed'; readonly error: string; readonly locations: readonly never[] }>;
  reverseGeocode(latitude: number, longitude: number): Promise<{ readonly status: 'resolved'; readonly location: GeocodedLocation } | { readonly status: 'missing' } | { readonly status: 'unconfigured' } | { readonly status: 'failed'; readonly error: string }>;
}

export class UnconfiguredGeocodingAdapter implements GeocodingAdapter {
  async geocode(request: GeocodingRequest): Promise<{ readonly status: 'unconfigured'; readonly locations: readonly never[] }> {
    if (!request.query.trim()) throw new TypeError('Geocoding query is required');
    return Object.freeze({ status: 'unconfigured', locations: Object.freeze([]) });
  }

  async reverseGeocode(latitude: number, longitude: number): Promise<{ readonly status: 'unconfigured' }> {
    validateCoordinates(latitude, longitude);
    return Object.freeze({ status: 'unconfigured' });
  }
}

export class UnconfiguredGeolocationAdapter implements GeolocationAdapter {
  async activate(request: GeolocationActivationRequest): Promise<{ readonly status: 'consent_required' } | { readonly status: 'unconfigured' }> {
    if (!request.consent) return Object.freeze({ status: 'consent_required' });
    if (request.latitude !== undefined || request.longitude !== undefined) {
      validateCoordinates(request.latitude ?? 0, request.longitude ?? 0);
    }
    return Object.freeze({ status: 'unconfigured' });
  }
}

export class UnconfiguredMapAdapter implements MapAdapter {
  async search(request: MapSearchRequest): Promise<{ readonly status: 'unconfigured'; readonly locations: readonly never[] }> {
    validateCoordinates(request.latitude, request.longitude);
    if (!Number.isFinite(request.radiusMeters) || request.radiusMeters <= 0) throw new TypeError('Map radius is invalid');
    return Object.freeze({ status: 'unconfigured', locations: Object.freeze([]) });
  }
}

export class UnconfiguredDirectionsAdapter implements DirectionsAdapter {
  async route(request: DirectionsRequest): Promise<{ readonly status: 'unconfigured' }> {
    validateCoordinates(request.latitude, request.longitude);
    if (!request.destinationEntityId.trim()) throw new TypeError('Directions destination is required');
    return Object.freeze({ status: 'unconfigured' });
  }
}

export class SharedLocationStore {
  private readonly areas = new Map<string, AdministrativeArea>();
  private readonly landmarks = new Map<string, Landmark>();
  private readonly entityLocations = new Map<string, EntityLocation>();
  private readonly entityLandmarks = new Map<string, EntityLandmark[]>();

  addArea(input: AdministrativeArea): AdministrativeArea {
    if (!input.areaId.trim() || !input.name.trim()) throw new TypeError('Administrative area id and name are required');
    if (input.type && input.type !== input.level) throw new TypeError('Administrative area level and type must match');
    if (input.code !== undefined && !input.code.trim()) throw new TypeError('Administrative area code is invalid');
    if (input.latitude !== undefined && input.longitude !== undefined) validateCoordinates(input.latitude, input.longitude);
    if ((input.latitude === undefined) !== (input.longitude === undefined)) throw new TypeError('Administrative area coordinates must be provided together');

    if (input.level === 'continent' && input.parentAreaId) throw new TypeError('Continent must not have a parent area');
    if (input.parentAreaId) {
      const parent = this.areas.get(input.parentAreaId);
      if (!parent) throw new TypeError('Unknown parent administrative area');
      if (!isValidParentLevel(parent.level, input.level)) throw new TypeError('Administrative area parent level is invalid');
    }

    const area = Object.freeze({ ...input, type: input.type ?? input.level });
    this.areas.set(area.areaId, area);
    return area;
  }

  getArea(areaId: string): AdministrativeArea | undefined {
    return this.areas.get(areaId);
  }

  lookupArea(areaId: string): AdministrativeArea | undefined {
    return this.areas.get(areaId);
  }

  getLocationHierarchy(parentAreaId?: string): readonly AdministrativeArea[] {
    if (parentAreaId !== undefined && !this.areas.has(parentAreaId)) throw new TypeError('Unknown parent administrative area');
    return this.lookupAreas(parentAreaId === undefined ? {} : { parentAreaId });
  }

  lookupAreas(filter: AdministrativeAreaLookup = {}): readonly AdministrativeArea[] {
    const name = filter.name?.trim().toLowerCase();
    const code = filter.code?.trim().toUpperCase();
    return Object.freeze([...this.areas.values()].filter((area) =>
      (!name || area.name.toLowerCase().includes(name))
      && (!code || area.code?.toUpperCase() === code)
      && (!filter.level || area.level === filter.level)
      && (!filter.parentAreaId || area.parentAreaId === filter.parentAreaId)));
  }

  getAreaDepth(areaId: string): number {
    const area = this.areas.get(areaId);
    if (!area) throw new TypeError('Unknown administrative area');
    return areaLevelDepth(area.level);
  }

  getAdministrativeChain(areaId: string): readonly string[] {
    const chain: string[] = [];
    const visited = new Set<string>();
    let current = this.areas.get(areaId);
    while (current) {
      if (visited.has(current.areaId)) throw new TypeError('Administrative area hierarchy contains a cycle');
      visited.add(current.areaId);
      chain.unshift(current.areaId);
      current = current.parentAreaId ? this.areas.get(current.parentAreaId) : undefined;
    }
    if (!chain.length) throw new TypeError('Unknown administrative area');
    return Object.freeze(chain);
  }

  addLandmark(input: Landmark): Landmark {
    if (!input.landmarkId.trim() || !input.name.trim()) throw new TypeError('Landmark id and name are required');
    validateCoordinates(input.latitude, input.longitude);
    if (!Number.isFinite(input.radiusMeters) || input.radiusMeters < 0) throw new TypeError('Landmark radius is invalid');
    if (!Number.isFinite(input.popularity) || input.popularity < 0) throw new TypeError('Landmark popularity is invalid');
    if (input.parentAreaId && !this.areas.has(input.parentAreaId)) throw new TypeError('Unknown parent administrative area');
    const landmark = Object.freeze({ ...input, aliases: Object.freeze([...input.aliases]) });
    this.landmarks.set(landmark.landmarkId, landmark);
    return landmark;
  }

  getLandmark(landmarkId: string): Landmark | undefined {
    return this.landmarks.get(landmarkId);
  }

  findLandmarksByName(name: string): readonly Landmark[] {
    const needle = name.toLowerCase();
    return Object.freeze([...this.landmarks.values()].filter((landmark) => landmark.name.toLowerCase().includes(needle) || landmark.aliases.some((alias) => alias.toLowerCase().includes(needle))));
  }

  findLandmarks(filter: LandmarkLookup = {}): readonly Landmark[] {
    const name = filter.name?.trim().toLowerCase();
    return Object.freeze([...this.landmarks.values()].filter((landmark) =>
      (!name || landmark.name.toLowerCase().includes(name) || landmark.aliases.some((alias) => alias.toLowerCase().includes(name)))
      && (!filter.type || landmark.type === filter.type)
      && (!filter.areaId || landmark.parentAreaId === filter.areaId)
      && (!filter.verifiedOnly || landmark.verified)));
  }

  findNearbyLandmarks(latitude: number, longitude: number, radiusMeters: number): readonly Landmark[] {
    validateCoordinates(latitude, longitude);
    if (!Number.isFinite(radiusMeters) || radiusMeters < 0) throw new TypeError('Landmark search radius is invalid');
    return Object.freeze([...this.landmarks.values()].filter((landmark) =>
      haversineMeters(latitude, longitude, landmark.latitude, landmark.longitude) <= radiusMeters));
  }

  setEntityLocation(input: EntityLocation): EntityLocation {
    if (!input.entityId.trim()) throw new TypeError('Entity location entity id is required');
    if (input.administrativeAreaIds.some((areaId) => !this.areas.has(areaId))) throw new TypeError('Unknown administrative area');
    if ((input.latitude === undefined) !== (input.longitude === undefined)) throw new TypeError('Entity latitude and longitude must be provided together');
    if (input.latitude !== undefined && input.longitude !== undefined) validateCoordinates(input.latitude, input.longitude);
    if (input.ownerSubjectId !== undefined && !input.ownerSubjectId.trim()) throw new TypeError('Entity location owner is invalid');
    if (input.serviceAreas) {
      for (const serviceArea of input.serviceAreas) {
        if (!serviceArea.areaId.trim() || !Number.isFinite(serviceArea.radiusMeters) || serviceArea.radiusMeters <= 0) throw new TypeError('Entity location service area is invalid');
        if (!['primary', 'secondary', 'tertiary'].includes(serviceArea.level)) throw new TypeError('Entity location service area level is invalid');
      }
    }
    const administrativeChain = input.administrativeChain
      ? [...input.administrativeChain]
      : input.administrativeAreaIds.map((areaId) => this.getAdministrativeChain(areaId)).flat().filter((areaId, index, chain) => chain.indexOf(areaId) === index);
    const location: EntityLocation = Object.freeze({
      ...input,
      administrativeAreaIds: Object.freeze([...input.administrativeAreaIds]),
      administrativeChain: Object.freeze(administrativeChain),
      ...(input.directionsImages ? { directionsImages: Object.freeze([...input.directionsImages]) } : {}),
      ...(input.serviceAreas ? { serviceAreas: Object.freeze(input.serviceAreas.map((area) => Object.freeze({ ...area }))) } : {}),
      precision: input.precision ?? 'exact',
    });
    this.entityLocations.set(input.entityId, location);
    return location;
  }

  getEntityLocation(entityId: string): EntityLocation | undefined {
    return this.entityLocations.get(entityId);
  }

  viewEntityLocation(entityId: string, context: LocationAccessContext = {}): EntityLocationView {
    const location = this.entityLocations.get(entityId);
    if (!location) return Object.freeze({ status: 'missing' });

    const roles = context.roles ?? [];
    const hasAdminRole = roles.includes('location_admin') || roles.includes('super_admin');
    const isOwner = location.ownerSubjectId !== undefined && context.requesterSubjectId === location.ownerSubjectId;
    const canReadExact = isOwner || hasAdminRole || roles.includes('location_editor');

    if (location.precision === 'hidden' && !canReadExact) return Object.freeze({ status: 'unauthorized' });
    if (location.precision === 'exact' && !canReadExact) return Object.freeze({ status: 'unauthorized' });

    if (location.precision === 'approximate') {
      if (!context.requesterSubjectId && !location.publiclyApproximate) return Object.freeze({ status: 'unauthorized' });
      const projected = location.latitude !== undefined && location.longitude !== undefined
        ? { latitude: roundCoordinate(location.latitude), longitude: roundCoordinate(location.longitude) }
        : {};
      return Object.freeze({ status: 'visible', location: Object.freeze({ ...location, ...projected }) });
    }

    if (location.precision === 'landmark') {
      const { latitude: _latitude, longitude: _longitude, plusCode: _plusCode, what3words: _what3words, ...projected } = location;
      void _latitude;
      void _longitude;
      void _plusCode;
      void _what3words;
      return Object.freeze({ status: 'visible', location: Object.freeze(projected) });
    }

    return Object.freeze({ status: 'visible', location });
  }

  addEntityLandmark(input: EntityLandmark): EntityLandmark {
    if (!this.entityLocations.has(input.entityId)) throw new TypeError('Unknown entity location');
    if (!this.landmarks.has(input.landmarkId)) throw new TypeError('Unknown landmark');
    if (input.distanceMeters !== undefined && (!Number.isFinite(input.distanceMeters) || input.distanceMeters < 0)) throw new TypeError('Entity landmark distance is invalid');
    if (input.priority !== undefined && (!Number.isFinite(input.priority) || input.priority < 1)) throw new TypeError('Entity landmark priority is invalid');

    const existing = this.entityLandmarks.get(input.entityId) ?? [];
    if (existing.length >= 10) throw new TypeError('Entity may declare at most 10 landmarks');
    if (input.isPrimary && existing.some((relation) => relation.isPrimary)) throw new TypeError('Entity already has a primary landmark');

    const relation = Object.freeze({ ...input });
    this.entityLandmarks.set(input.entityId, [...existing, relation]);
    return relation;
  }

  listPrimaryLandmarks(entityId: string): readonly Landmark[] {
    const primaryIds = new Set(this.listEntityLandmarks(entityId).filter((relation) => relation.isPrimary).map((relation) => relation.landmarkId));
    return Object.freeze([...this.landmarks.values()].filter((landmark) => primaryIds.has(landmark.landmarkId)));
  }

  filterEntityLandmarks(entityId: string, filter: EntityLandmarkFilter = {}): readonly EntityLandmark[] {
    return Object.freeze(this.listEntityLandmarks(entityId).filter((relation) => {
      const landmark = this.landmarks.get(relation.landmarkId);
      return (!filter.relation || relation.relation === filter.relation)
        && (!filter.type || landmark?.type === filter.type)
        && (!filter.maxDistanceMeters || (relation.distanceMeters !== undefined && relation.distanceMeters <= filter.maxDistanceMeters));
    }));
  }

  searchLocationEntities(query: string): readonly string[] {
    const normalized = query.trim().toLowerCase();
    if (!normalized) throw new TypeError('Location entity search query is required');
    const matchedLandmarkIds = new Set(this.findLandmarks({ name: normalized.replace(/^.*\bnear\s+/i, '').trim() }).map((landmark) => landmark.landmarkId));
    return Object.freeze([...this.entityLocations.keys()].filter((entityId) => {
      const relations = this.entityLandmarks.get(entityId) ?? [];
      return relations.some((relation) => matchedLandmarkIds.has(relation.landmarkId));
    }));
  }

  listEntityLandmarks(entityId: string): readonly EntityLandmark[] {
    return Object.freeze([...(this.entityLandmarks.get(entityId) ?? [])]);
  }
}

function validateCoordinates(latitude: number, longitude: number): void {
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    throw new TypeError('Location coordinates are invalid');
  }
}

const AREA_DEPTH: Record<AdministrativeAreaLevel, number> = {
  continent: 0,
  region: 1,
  country: 2,
  state: 3,
  sub_county: 4,
  ward: 5,
  city: 6,
  neighborhood: 7,
  street: 8,
  building: 9,
};

function areaLevelDepth(level: AdministrativeAreaLevel): number {
  return AREA_DEPTH[level];
}

function isValidParentLevel(parent: AdministrativeAreaLevel, child: AdministrativeAreaLevel): boolean {
  if (child === 'region') return parent === 'continent';
  if (child === 'country') return parent === 'region' || parent === 'continent';
  if (child === 'state') return parent === 'country';
  if (child === 'sub_county') return parent === 'state';
  if (child === 'ward') return parent === 'sub_county';
  if (child === 'city') return parent === 'state' || parent === 'country' || parent === 'sub_county' || parent === 'ward';
  if (child === 'neighborhood') return parent === 'city' || parent === 'ward';
  if (child === 'street') return parent === 'neighborhood';
  if (child === 'building') return parent === 'street';
  return false;
}

function haversineMeters(latitudeA: number, longitudeA: number, latitudeB: number, longitudeB: number): number {
  const earthRadiusMeters = 6371000;
  const toRadians = (degrees: number) => degrees * Math.PI / 180;
  const latitudeDelta = toRadians(latitudeB - latitudeA);
  const longitudeDelta = toRadians(longitudeB - longitudeA);
  const a = Math.sin(latitudeDelta / 2) ** 2
    + Math.cos(toRadians(latitudeA)) * Math.cos(toRadians(latitudeB)) * Math.sin(longitudeDelta / 2) ** 2;
  return 2 * earthRadiusMeters * Math.asin(Math.sqrt(a));
}

function roundCoordinate(value: number): number {
  return Math.round(value * 100) / 100;
}

