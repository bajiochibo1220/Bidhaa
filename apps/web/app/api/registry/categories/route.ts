import { DEFAULT_CATEGORIES } from '../../../../../../packages/shared-kernel/src/category-registry/index.ts';

export function GET(): Response {
  return Response.json({ categories: DEFAULT_CATEGORIES });
}
