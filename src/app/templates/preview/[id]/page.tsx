import TemplatePreviewPage from "@/app/templates/_components/TemplatePreviewPage";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function TemplatePreviewRoutePage({ params }: PageProps) {
  const { id } = await params;

  if (!id) {
    return null;
  }

  return <TemplatePreviewPage id={id} />;
}
