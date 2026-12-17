import {
  DEFAULT_CATEGORIES,
  DEFAULT_SUB_TYPES,
} from '../../../../../../../../packages/shared-kernel/src/category-registry/index.ts';

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }): Promise<Response> {
  const { slug } = await context.params;
  const category = DEFAULT_CATEGORIES.find((item) => item.slug === slug && item.status === 'active');
  if (!category) return Response.json({ error: 'Category was not found', code: 'NOT_FOUND' }, { status: 404 });
  const subTypes = DEFAULT_SUB_TYPES.filter((item) => item.categoryId === category.id && item.status === 'active');
  return Response.json({ category: category.slug, subTypes });
}
