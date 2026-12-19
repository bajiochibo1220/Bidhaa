import { randomUUID } from 'node:crypto';
import type { Prisma } from '@prisma/client';
import { createDatabaseClient } from '@bidhaalink/database';
import { DEFAULT_CATEGORIES } from '../../../../../../packages/shared-kernel/src/category-registry/index.ts';
import { parseBusinessCategoryConfig } from '../../../../../../packages/shared-kernel/src/business-category-config/index.ts';
function admin(request: Request): string | null {
  return request.headers.get('x-bidhaalink-role')?.trim() === 'admin' ? request.headers.get('x-bidhaalink-user-id')?.trim() || null : null;
}
export async function GET(request: Request): Promise<Response> {
  if (!admin(request)) return Response.json({ error: 'Administrator access is required.' }, { status: 403 });
  try {
    const categories = await createDatabaseClient().businessCategoryConfigRecord.findMany({ orderBy: { sortOrder: 'asc' }, select: { categoryId: true, name: true, icon: true, sortOrder: true, config: true, updatedAt: true } });
    return Response.json({ categories });
  } catch { return Response.json({ error: 'Category configurations could not be loaded.' }, { status: 503 }); }
}

export async function PATCH(request: Request): Promise<Response> {
  const actorId = admin(request);
  if (!actorId) return Response.json({ error: 'Administrator access is required.' }, { status: 403 });
  let body: { categoryId?: unknown; name?: unknown; sortOrder?: unknown; config?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Enter valid category configuration.' }, { status: 400 }); }
  const categoryId = typeof body.categoryId === 'string' ? body.categoryId : '';
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const sortOrder = Number(body.sortOrder);
  const config = parseBusinessCategoryConfig(categoryId, body.config);
  if (!config || !name || name.length > 100 || !Number.isInteger(sortOrder) || sortOrder < 0 || sortOrder > 1000) return Response.json({ error: 'Check the category name, sort order, commerce mode and configuration fields.' }, { status: 400 });
  try {
    const database = createDatabaseClient();
    const category = await database.$transaction(async (transaction) => {
      const current = await transaction.businessCategoryConfigRecord.findUnique({ where: { categoryId }, select: { name: true, sortOrder: true, config: true } });
      if (!current) return null;
      const updated = await transaction.businessCategoryConfigRecord.update({ where: { categoryId }, data: { name, sortOrder, icon: config.icon, config: config as unknown as Prisma.InputJsonValue }, select: { categoryId: true, name: true, icon: true, sortOrder: true, config: true, updatedAt: true } });
      await transaction.auditLog.create({ data: { id: randomUUID(), actorId, actorType: 'admin', action: 'business.category_config.updated', entityType: 'BusinessCategoryConfigRecord', entityId: categoryId, category: categoryId, changes: { fields: [...Object.keys(config), 'name', 'sortOrder'] }, metadata: { previousName: current.name, previousSortOrder: current.sortOrder, previousConfig: current.config } } });
      return updated;
    });
    if (!category) return Response.json({ error: 'This category configuration was not found.' }, { status: 404 });
    return Response.json({ category });
  } catch { return Response.json({ error: 'Category configuration could not be saved.' }, { status: 503 }); }
}
