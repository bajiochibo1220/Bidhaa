import { createDatabaseClient } from '@bidhaalink/database';
import type { DirectoryEntity, DirectoryFilters } from '../../../../../packages/shared-kernel/src/aggregation/index.ts';
import { OneDirectory } from '../../../../../packages/shared-kernel/src/aggregation/index.ts';
import { createDemoDirectory } from './_fixtures.ts';

export interface DirectoryOrigin {
  readonly latitude: number;
  readonly longitude: number;
}

export interface DirectoryAnalyticsEvent {
  readonly event: 'aggregation.viewed' | 'aggregation.compared' | 'aggregation.best_of.viewed';
  readonly category: string;
  readonly resultCount: number;
  readonly comparisonCount?: number;
}

export interface DirectoryCatalog {
  readonly dataSource: 'database' | 'demo-fixtures';
  readonly complete: false;
  search(filters: DirectoryFilters, origin?: DirectoryOrigin): Promise<readonly DirectoryEntity[]>;
  bestOf(category: string, region?: string, country?: string, limit?: number): Promise<readonly DirectoryEntity[]>;
  compare(ids: readonly string[]): Promise<readonly DirectoryEntity[]>;
  recordEvent(event: DirectoryAnalyticsEvent): Promise<void>;
}

export class DirectoryCatalogUnavailableError extends Error {
  constructor() {
    super('Configure DATABASE_URL or explicitly select demo directory mode');
    this.name = 'DirectoryCatalogUnavailableError';
  }
}

type DatabaseClient = ReturnType<typeof createDatabaseClient>;
type DirectoryGlobal = typeof globalThis & { bidhaalinkDirectoryDatabase?: DatabaseClient };
const runtime = globalThis as DirectoryGlobal;

function getDatabaseClient(): DatabaseClient {
  if (!process.env.DATABASE_URL) throw new DirectoryCatalogUnavailableError();
  runtime.bidhaalinkDirectoryDatabase ??= createDatabaseClient();
  return runtime.bidhaalinkDirectoryDatabase;
}

function toDirectoryEntity(record: Awaited<ReturnType<DatabaseClient['directoryEntityRecord']['findMany']>>[number], origin?: DirectoryOrigin): DirectoryEntity {
  if (typeof record.attributes !== 'object' || record.attributes === null || Array.isArray(record.attributes)) {
    throw new TypeError(`Directory entity ${record.id} has invalid comparison attributes`);
  }
  const entity: DirectoryEntity = {
    id: record.id,
    name: record.name,
    category: record.category,
    location: record.location,
    ...(record.countryName ? { country: record.countryName } : {}),
    ...(record.countryCode ? { countryCode: record.countryCode } : {}),
    ...(record.region ? { region: record.region } : {}),
    ...(record.landmark ? { landmark: record.landmark } : {}),
    ...(record.latitude !== null ? { latitude: record.latitude } : {}),
    ...(record.longitude !== null ? { longitude: record.longitude } : {}),
    rating: record.rating,
    ...(record.price !== null ? { price: record.price.toNumber() } : {}),
    ...(record.currency ? { currency: record.currency } : {}),
    specialties: record.specialties,
    availability: record.availability,
    verification: record.verification,
    attributes: record.attributes,
  };
  if (origin && entity.latitude !== undefined && entity.longitude !== undefined) {
    const latitudeDelta = (entity.latitude - origin.latitude) * Math.PI / 180;
    const longitudeDelta = (entity.longitude - origin.longitude) * Math.PI / 180;
    const originLatitude = origin.latitude * Math.PI / 180;
    const latitude = entity.latitude * Math.PI / 180;
    const haversine = Math.sin(latitudeDelta / 2) ** 2 +
      Math.cos(originLatitude) * Math.cos(latitude) * Math.sin(longitudeDelta / 2) ** 2;
    return { ...entity, distanceKm: 6371 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine)) };
  }
  return entity;
}

function createDatabaseCatalog(): DirectoryCatalog {
  const database = getDatabaseClient();
  const mapRecords = (records: Awaited<ReturnType<DatabaseClient['directoryEntityRecord']['findMany']>>, origin?: DirectoryOrigin) =>
    records.map((record) => toDirectoryEntity(record, origin));

  return {
    dataSource: 'database',
    complete: false,
    async search(filters, origin) {
      const records = await database.directoryEntityRecord.findMany({
        where: {
          isPublished: true,
          isDemo: false,
          ...(filters.category ? { category: { equals: filters.category, mode: 'insensitive' } } : {}),
          ...(filters.country ? { countryName: { contains: filters.country, mode: 'insensitive' } } : {}),
          ...(filters.location ? { location: { contains: filters.location, mode: 'insensitive' } } : {}),
          ...(filters.countryCode ? { countryCode: { equals: filters.countryCode, mode: 'insensitive' } } : {}),
          ...(filters.region ? { region: { contains: filters.region, mode: 'insensitive' } } : {}),
          ...(filters.landmark ? { landmark: { contains: filters.landmark, mode: 'insensitive' } } : {}),
          ...(filters.minimumRating !== undefined ? { rating: { gte: filters.minimumRating } } : {}),
          ...(filters.minimumPrice !== undefined || filters.maximumPrice !== undefined ? {
            price: {
              ...(filters.minimumPrice !== undefined ? { gte: filters.minimumPrice } : {}),
              ...(filters.maximumPrice !== undefined ? { lte: filters.maximumPrice } : {}),
            },
          } : {}),
          ...(filters.currency ? { currency: { equals: filters.currency, mode: 'insensitive' } } : {}),
          ...(filters.specialty ? { specialties: { has: filters.specialty } } : {}),
          ...(filters.availability ? { availability: filters.availability } : {}),
          ...(filters.verification ? { verification: filters.verification } : {}),
        },
      });
      const directory = new OneDirectory();
      for (const entity of mapRecords(records, origin)) directory.register(entity);
      return directory.search(filters);
    },
    async bestOf(category, region, country, limit = 10) {
      const list = await database.directoryBestOfList.findFirst({
        where: {
          category: { equals: category, mode: 'insensitive' },
          status: 'published',
          ...(region ? { region: { contains: region, mode: 'insensitive' } } : {}),
          ...(country ? { countryName: { contains: country, mode: 'insensitive' } } : {}),
        },
        orderBy: { updatedAt: 'desc' },
        include: {
          entries: {
            where: {
              entity: {
                isPublished: true,
                isDemo: false,
                category: { equals: category, mode: 'insensitive' },
              },
            },
            take: limit,
            orderBy: { rank: 'asc' },
            include: { entity: true },
          },
        },
      });
      if (!list) return [];
      return list.entries
        .filter(({ entity }) => entity.isPublished && entity.category.toLowerCase() === category.toLowerCase())
        .map(({ entity }) => toDirectoryEntity(entity));
    },
    async compare(ids) {
      const records = await database.directoryEntityRecord.findMany({
        where: { id: { in: [...ids] }, isPublished: true, isDemo: false },
      });
      const directory = new OneDirectory();
      for (const entity of mapRecords(records)) directory.register(entity);
      return directory.compare(ids);
    },
    async recordEvent(event) {
      await database.directoryAnalyticsEvent.create({
        data: {
          id: crypto.randomUUID(),
          event: event.event,
          category: event.category,
          resultCount: event.resultCount,
          ...(event.comparisonCount !== undefined ? { comparisonCount: event.comparisonCount } : {}),
        },
      });
    },
  };
}

function createDemoCatalog(): DirectoryCatalog {
  return {
    dataSource: 'demo-fixtures',
    complete: false,
    async search(filters) {
      return createDemoDirectory().search(filters);
    },
    async bestOf(category, region, country, limit = 10) {
      return createDemoDirectory().bestOf(category, limit, { ...(region ? { region } : {}), ...(country ? { country } : {}) });
    },
    async compare(ids) {
      return createDemoDirectory().compare(ids);
    },
    async recordEvent() {},
  };
}

export function createDirectoryCatalog(): DirectoryCatalog {
  if (process.env.BIDHAALINK_DIRECTORY_MODE === 'demo') return createDemoCatalog();
  return createDatabaseCatalog();
}
