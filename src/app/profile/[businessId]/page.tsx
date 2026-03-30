import ProfileBusiness from '@/domain/profile/ProfileBusiness';

interface PageProps {
  params: Promise<{ businessId: string }>;
}

export default async function Page({ params }: PageProps) {
  const { businessId: slug } = await params;

  if (!slug) {
    return null;
  }

  return (
    <ProfileBusiness slug={slug} />
  );
}