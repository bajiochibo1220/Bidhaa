import { redirect } from 'next/navigation';
import { DEFAULT_CATEGORIES } from '../../../../../packages/shared-kernel/src/category-registry/index.ts';
import HealthDirectory from '../../health/HealthDirectory';

export default async function BusinessCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (category === 'health') return <HealthDirectory />;
  if (!DEFAULT_CATEGORIES.some((item) => item.slug === category)) redirect('/businesses');
  redirect(`/directory/${encodeURIComponent(category)}`);
}
