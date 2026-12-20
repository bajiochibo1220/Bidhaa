import { redirect } from 'next/navigation';

export default async function UserProfileAlias({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  redirect(`/profile/${encodeURIComponent(username)}`);
}
