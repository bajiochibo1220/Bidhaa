import { createDatabaseClient } from '../packages/database/src/index.ts';
import { BUSINESS_CATEGORY_CONFIGS } from '../packages/shared-kernel/src/business-category-config/index.ts';
import { DEFAULT_CATEGORIES } from '../packages/shared-kernel/src/category-registry/index.ts';

if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required.');
const database = createDatabaseClient();
try {
  for (const category of DEFAULT_CATEGORIES) {
    const config = BUSINESS_CATEGORY_CONFIGS.find((item) => item.categoryId === category.slug);
    if (!config) throw new Error(`Missing configuration for ${category.slug}.`);
    const data = { name: category.name, icon: category.icon, sortOrder: category.order, config, updatedAt: new Date() };
    await database.businessCategoryConfigRecord.upsert({ where: { categoryId: category.slug }, create: { categoryId: category.slug, ...data }, update: data });
  }
  process.stdout.write(`Synchronized ${BUSINESS_CATEGORY_CONFIGS.length} category configurations.\n`);
} finally { await database.$disconnect(); }
