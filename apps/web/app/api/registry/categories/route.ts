import { createDatabaseClient } from '@bidhaalink/database';
import { BUSINESS_CATEGORY_CONFIGS } from '../../../../../../packages/shared-kernel/src/business-category-config/index.ts';
import { DEFAULT_CATEGORIES } from '../../../../../../packages/shared-kernel/src/category-registry/index.ts';

function defaults() {
  return DEFAULT_CATEGORIES.map((category) => ({ ...category, config: BUSINESS_CATEGORY_CONFIGS.find((item) => item.categoryId === category.slug) }));
}

export function GET(): Response | Promise<Response> {
  const fallback = () => Response.json(
    { categories: defaults(), source: 'registry' },
    { headers: { 'cache-control': 'public, max-age=30, stale-while-revalidate=30' } },
  );
  if (!process.env.DATABASE_URL) return fallback();
  return (async () => {
    try {
      const records = await createDatabaseClient().businessCategoryConfigRecord.findMany({ orderBy: { sortOrder: 'asc' } });
      if (records.length !== DEFAULT_CATEGORIES.length) return fallback();
      return Response.json(
        { categories: records.map((record) => ({ id: record.categoryId, slug: record.categoryId, name: record.name, icon: record.icon, order: record.sortOrder, config: record.config })), source: 'database' },
        { headers: { 'cache-control': 'public, max-age=30, stale-while-revalidate=30' } },
      );
    } catch {
      return fallback();
    }
  })();
}
