import CustomerCardViewerPage from "@/app/cards/_components/CustomerCardViewerPage";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Xem trước nháp theo slug công khai trên URL: /{slug}/preview */
export default async function CardPreviewBySlugPage({ params }: PageProps) {
  const { slug } = await params;

  if (!slug) {
    return null;
  }

  return <CustomerCardViewerPage slug={slug} mode="preview" />;
}
