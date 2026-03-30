import CustomerCardViewerPage from "@/app/cards/_components/CustomerCardViewerPage";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function PreviewCardPage({ params }: PageProps) {
  const { slug } = await params;

  if (!slug) {
    return null;
  }

  return <CustomerCardViewerPage slug={slug} mode="preview" />;
}
