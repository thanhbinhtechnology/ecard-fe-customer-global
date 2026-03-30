import ProfileTemplate from "@/domain/profile/ProfileTemplate";

interface PageProps {
  params: Promise<{ templateId: string }>;
}

export default async function Page({ params }: PageProps) {
  const { templateId } = await params;

  if (!templateId) {
    return null;
  }

  return <ProfileTemplate templateId={templateId} />;
}
