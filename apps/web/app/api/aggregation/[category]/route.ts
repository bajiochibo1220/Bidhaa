import type { DirectoryFilters, DirectorySort } from '../../../../../../packages/shared-kernel/src/aggregation/index.ts';
import { createDirectoryCatalog, DirectoryCatalogUnavailableError, type DirectoryCatalog } from '../_repository.ts';

export async function GET(request: Request, context: { params: Promise<{ category: string }> }): Promise<Response> {
  const { category } = await context.params;
  const url = new URL(request.url);

  const sort = url.searchParams.get('sort');
  const availability = url.searchParams.get('availability');
  const verification = url.searchParams.get('verification');
  const minRating = url.searchParams.get('minRating');
  const minPrice = url.searchParams.get('minPrice');
  const maxPrice = url.searchParams.get('maxPrice');
  const currency = url.searchParams.get('currency');
  const specialties = url.searchParams.getAll('specialty');
  const originLatitude = url.searchParams.get('originLatitude');
  const originLongitude = url.searchParams.get('originLongitude');
  const validSorts = ['relevance', 'distance', 'rating', 'price', 'name', 'alphabet'] as const;
  const validAvailability = ['available', 'limited', 'unavailable'] as const;
  const validVerification = ['verified', 'unverified'] as const;
  const isOneOf = <T extends string>(value: string, options: readonly T[]): value is T =>
    options.some((option) => option === value);
  const parseNumber = (value: string | null): number | undefined => {
    if (value === null) return undefined;
    if (value.trim() === '') return Number.NaN;
    return Number(value);
  };
  const parsedMinRating = parseNumber(minRating);
  const parsedMinPrice = parseNumber(minPrice);
  const parsedMaxPrice = parseNumber(maxPrice);
  const parsedOriginLatitude = parseNumber(originLatitude);
  const parsedOriginLongitude = parseNumber(originLongitude);
  const hasOrigin = parsedOriginLatitude !== undefined || parsedOriginLongitude !== undefined;
  const validOrigin = parsedOriginLatitude !== undefined &&
    parsedOriginLongitude !== undefined &&
    Number.isFinite(parsedOriginLatitude) &&
    parsedOriginLatitude >= -90 &&
    parsedOriginLatitude <= 90 &&
    Number.isFinite(parsedOriginLongitude) &&
    parsedOriginLongitude >= -180 &&
    parsedOriginLongitude <= 180;

  if (
    !category.trim() ||
    [...url.searchParams.values()].some((value) => value.length > 128) ||
    specialties.length > 10 ||
    (sort !== null && !isOneOf(sort, validSorts)) ||
    (availability !== null && !isOneOf(availability, validAvailability)) ||
    (verification !== null && !isOneOf(verification, validVerification)) ||
    (parsedMinRating !== undefined && (!Number.isFinite(parsedMinRating) || parsedMinRating < 0 || parsedMinRating > 5)) ||
    (parsedMinPrice !== undefined && (!Number.isFinite(parsedMinPrice) || parsedMinPrice < 0)) ||
    (parsedMaxPrice !== undefined && (!Number.isFinite(parsedMaxPrice) || parsedMaxPrice < 0)) ||
    (parsedMinPrice !== undefined && parsedMaxPrice !== undefined && parsedMinPrice > parsedMaxPrice) ||
    (currency !== null && !/^[A-Za-z]{3}$/.test(currency)) ||
    ((parsedMinPrice !== undefined || parsedMaxPrice !== undefined || sort === 'price') && currency === null) ||
    (hasOrigin && !validOrigin) ||
    (sort === 'distance' && !validOrigin)
  ) {
    return Response.json({ error: 'Invalid directory filters', code: 'VALIDATION' }, { status: 400 });
  }

  const directorySort: DirectorySort = sort === null || sort === 'alphabet'
    ? 'name'
    : isOneOf(sort, validSorts)
      ? sort
      : 'name';
  const filters: DirectoryFilters = {
    category,
    ...(url.searchParams.get('location') ? { location: url.searchParams.get('location')! } : {}),
    ...(url.searchParams.get('country') ? { country: url.searchParams.get('country')! } : {}),
    ...(url.searchParams.get('countryCode') ? { countryCode: url.searchParams.get('countryCode')! } : {}),
    ...(url.searchParams.get('region') ? { region: url.searchParams.get('region')! } : {}),
    ...(url.searchParams.get('landmark') ? { landmark: url.searchParams.get('landmark')! } : {}),
    ...(specialties.length > 0 ? { specialties } : {}),
    ...(parsedMinRating !== undefined ? { minimumRating: parsedMinRating } : {}),
    ...(parsedMinPrice !== undefined ? { minimumPrice: parsedMinPrice } : {}),
    ...(parsedMaxPrice !== undefined ? { maximumPrice: parsedMaxPrice } : {}),
    ...(currency ? { currency: currency.toUpperCase() } : {}),
    ...(availability && isOneOf(availability, validAvailability) ? { availability } : {}),
    ...(verification && isOneOf(verification, validVerification) ? { verification } : {}),
    sort: directorySort,
  };

  let catalog: DirectoryCatalog;
  try {
    catalog = createDirectoryCatalog();
  } catch (error) {
    if (error instanceof DirectoryCatalogUnavailableError) {
      return Response.json({ error: error.message, code: 'DIRECTORY_UNAVAILABLE' }, { status: 503 });
    }
    throw error;
  }
  const origin = validOrigin
    ? { latitude: parsedOriginLatitude, longitude: parsedOriginLongitude }
    : undefined;
  const entities = await catalog.search(filters, origin);
  const event = 'aggregation.viewed';
  await catalog.recordEvent({ event, category, resultCount: entities.length });
  return Response.json({
    category,
    entities,
    event,
    eventRecorded: catalog.dataSource === 'database',
    dataSource: catalog.dataSource,
    complete: catalog.complete,
  });
}
