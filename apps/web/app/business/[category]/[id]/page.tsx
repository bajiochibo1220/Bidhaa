import { redirect } from 'next/navigation';

export default async function BusinessProfileAlias({ params }: { params: Promise<{ category: string; id: string }> }) {
  const { category, id } = await params;
  redirect(`/businesses/${encodeURIComponent(category)}/${encodeURIComponent(id)}`);
}
