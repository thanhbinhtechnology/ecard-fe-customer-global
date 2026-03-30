/**
 * Server-only share meta fetcher.
 * Uses plain fetch (no axios / no Redux) so it's safe to call
 * inside Next.js server components and generateMetadata().
 */

export interface IShareMetaServerRecord {
  slug?: string;
  title?: string;
  description?: string;
  image?: string;
  canonicalUrl?: string;
  redirectUrl?: string;
}

const normalizeServerResponse = (json: any): IShareMetaServerRecord => {
  return json?.data?.data ?? json?.data ?? json ?? {};
};

/**
 * Fetch share-meta record by slug from backend API.
 * Returns null on 404 or any network error.
 */
export async function getShareMetaBySlugServer(
  slug: string
): Promise<IShareMetaServerRecord | null> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) return null;

  try {
    const res = await fetch(
      `${apiUrl}/api/v1/share-meta/${encodeURIComponent(slug)}`,
      {
        // Don't cache — each deployment may update the record
        next: { revalidate: 60 },
      }
    );

    if (!res.ok) return null;

    const json = await res.json();
    return normalizeServerResponse(json);
  } catch {
    return null;
  }
}
