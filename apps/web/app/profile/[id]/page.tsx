import ProfileExperience from '../ProfileExperience';

export default function ProfilePage({ params }: { readonly params: Promise<{ id: string }> }) {
  return <ProfileExperience params={params} />;
}
