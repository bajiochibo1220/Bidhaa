import {
  DEFAULT_CATEGORIES,
  DEFAULT_ROLE_TYPES,
} from '../../../../../../packages/shared-kernel/src/category-registry/index.ts';

export function GET(request: Request): Response {
  const categorySlug = new URL(request.url).searchParams.get('category')?.trim();
  if (!categorySlug) {
    return Response.json({ error: 'category query parameter is required', code: 'VALIDATION' }, { status: 400 });
  }
  const category = DEFAULT_CATEGORIES.find((item) => item.slug === categorySlug && item.status === 'active');
  if (!category) return Response.json({ error: 'Category was not found', code: 'NOT_FOUND' }, { status: 404 });
  const roleTypes = DEFAULT_ROLE_TYPES
    .filter((roleType) => roleType.categoryId === category.id && roleType.status === 'active')
    .map(({ permissions: _permissions, ...roleType }) => roleType);
  return Response.json({ category: category.slug, roleTypes });
}
