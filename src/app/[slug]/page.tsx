import type { Metadata } from 'next';
import CustomerCardViewerPage from "@/app/cards/_components/CustomerCardViewerPage";
import { getShareMetaBySlugServer } from '@/services/shareMeta.server';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  if (!slug) return {};

  const meta = await getShareMetaBySlugServer(slug);

  if (!meta) return { title: 'Thiệp Online' };

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? '';
  const pageUrl = meta.canonicalUrl || (siteUrl ? `${siteUrl}/${slug}` : undefined);

  return {
    title: meta.title ?? 'Thiệp Online',
    description: meta.description ?? undefined,
    openGraph: {
      title: meta.title ?? 'Thiệp Online',
      description: meta.description ?? undefined,
      url: pageUrl,
      type: 'website',
      images: meta.image
        ? [{ url: meta.image, width: 1200, height: 630, alt: meta.title ?? 'Thiệp Online' }]
        : undefined,
    },
    // Zalo and other crawlers also read standard twitter card tags
    twitter: {
      card: 'summary_large_image',
      title: meta.title ?? 'Thiệp Online',
      description: meta.description ?? undefined,
      images: meta.image ? [meta.image] : undefined,
    },
    ...(pageUrl ? { alternates: { canonical: pageUrl } } : {}),
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  if (!slug) {
    return null;
  }

  return <CustomerCardViewerPage slug={slug} mode="published" />;
}