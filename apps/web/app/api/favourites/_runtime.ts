import { SharedFavouritesStore, type FavouriteReference } from '../../../../../packages/shared-kernel/src/favourites/index';

type RuntimeGlobal = typeof globalThis & { bidhaaLinkFavouritesStore?: SharedFavouritesStore };
const runtime = globalThis as RuntimeGlobal;
runtime.bidhaaLinkFavouritesStore ??= new SharedFavouritesStore();
export const favouritesStore = runtime.bidhaaLinkFavouritesStore;

export function authenticate(request: Request): { readonly userId: string } | null {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  return userId ? Object.freeze({ userId }) : null;
}

export function favouritesJson(value: unknown, status = 200): Response {
  return Response.json(value, { status });
}
