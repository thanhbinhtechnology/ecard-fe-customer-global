"use client";

import { useEffect, useMemo, useState } from "react";
import WeddingInvitation from "@/domain/WeddingInvitation";
import { CustomerCardsService } from "@/lib/api/services/CustomerCardsService";
import { PublicApIsService } from "@/lib/api/services/PublicApIsService";

type ViewerMode = "preview" | "published";

type CustomerCardStatus = "draft" | "publish" | "published";

interface CustomerCardPayload {
  id: string;
  status?: CustomerCardStatus;
  dataJson?: Record<string, unknown>;
  customerBsId?: string | null;
  slug?: string | null;
}

const DRAFT_STATUSES = new Set<CustomerCardStatus>(["draft"]);
const PUBLISHED_STATUSES = new Set<CustomerCardStatus>(["publish", "published"]);

/** UUID v4 (và biến thể) — dùng fallback GET theo id cho link cũ. */
const UUID_LIKE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isLikelyCustomerCardId(segment: string): boolean {
  return UUID_LIKE.test(segment.trim());
}

const normalizeCardPayload = (raw: any): CustomerCardPayload | null => {
  const data = raw?.data ?? raw ?? null;

  if (!data?.id) {
    return null;
  }

  const rawDataJson = data.dataJson ?? data.data_json ?? {};
  const parsedDataJson =
    typeof rawDataJson === "string"
      ? (() => {
          try {
            return JSON.parse(rawDataJson);
          } catch {
            return {};
          }
        })()
      : rawDataJson;

  return {
    id: String(data.id),
    status: data.status,
    dataJson: parsedDataJson,
    customerBsId: data.customerBsId ?? data.customer_bs_id ?? data.customerBusinessId ?? null,
    slug:
      data.slug ??
      (typeof data.shareUrl === "string" ? data.shareUrl.split("/").filter(Boolean).pop() : null) ??
      null,
  };
};

interface CustomerCardViewerPageProps {
  /** Slug trên URL, hoặc UUID (link cũ — chỉ preview + JWT). */
  slug: string;
  mode: ViewerMode;
}

export default function CustomerCardViewerPage({ slug: segment, mode }: CustomerCardViewerPageProps) {
  const [card, setCard] = useState<CustomerCardPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const fetchCard = async () => {
      if (!segment?.trim()) {
        setLoadError("Thiệp không tồn tại.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setLoadError(null);

        let response: any;

        if (mode === "published") {
          const trimmed = segment.trim();
          if (isLikelyCustomerCardId(trimmed)) {
            response = await CustomerCardsService.customerCardControllerFindOneCustomerCard({
              id: trimmed,
            });
          } else {
            response = await PublicApIsService.publicCustomerCardControllerFindPublishedBySlug({
              slug: trimmed,
            });
          }
        } else {
          const trimmed = segment.trim();
          if (isLikelyCustomerCardId(trimmed)) {
            response = await CustomerCardsService.customerCardControllerFindOneCustomerCard({
              id: trimmed,
            });
          } else {
            response = await CustomerCardsService.customerCardControllerFindOneCustomerCardBySlug({
              slug: trimmed,
            });
          }
        }

        const normalized = normalizeCardPayload(response);

        if (!normalized) {
          throw new Error("Card not found");
        }

        if (mode === "preview" && !DRAFT_STATUSES.has(normalized.status ?? "draft")) {
          throw new Error("Card is not draft");
        }

        if (mode === "published" && !PUBLISHED_STATUSES.has(normalized.status ?? "draft")) {
          throw new Error("Card is not published");
        }

        if (mounted) {
          setCard(normalized);
        }
      } catch {
        if (mounted) {
          setLoadError("Không tìm thấy thiệp hoặc bạn không có quyền truy cập.");
          setCard(null);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchCard();

    return () => {
      mounted = false;
    };
  }, [segment, mode]);

  const invitationSlug =
    (card?.slug && String(card.slug).trim()) || segment.trim() || null;

  const content = useMemo(() => {
    if (loading) {
      return (
        <div className="flex min-h-screen items-center justify-center text-gray-500">
          {/* Đang tải thiệp... */}
        </div>
      );
    }

    if (loadError || !card) {
      return (
        <div className="flex min-h-screen items-center justify-center px-6 text-center text-gray-600">
          {loadError ?? "Không tìm thấy thiệp."}
        </div>
      );
    }

    return (
      <WeddingInvitation
        dataJson={card.dataJson}
        invitationMeta={{
          cardId: card.id,
          customerBsId: card.customerBsId ?? null,
          slug: invitationSlug,
        }}
      />
    );
  }, [card, invitationSlug, loadError, loading]);

  return content;
}
