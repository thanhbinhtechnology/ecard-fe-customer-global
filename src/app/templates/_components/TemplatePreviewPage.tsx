"use client";

import { useEffect, useMemo, useState } from "react";
import WeddingInvitation from "@/domain/WeddingInvitation";
import { CardTemplatesService } from "@/lib/api/services/CardTemplatesService";

interface TemplatePayload {
  id: string;
  status?: "draft" | "published" | "archived";
  dataJson?: Record<string, unknown>;
}

interface TemplatePreviewPageProps {
  id: string;
}

const normalizeTemplatePayload = (raw: any): TemplatePayload | null => {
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
  };
};

export default function TemplatePreviewPage({ id }: TemplatePreviewPageProps) {
  const [template, setTemplate] = useState<TemplatePayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const fetchTemplate = async () => {
      if (!id) {
        setLoadError("Mẫu thiệp không tồn tại.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setLoadError(null);
        const response = await CardTemplatesService.cardTemplateControllerFindOne({ id });
        const normalized = normalizeTemplatePayload(response);

        if (!normalized) {
          throw new Error("Template not found");
        }

        if (mounted) {
          setTemplate(normalized);
        }
      } catch {
        if (mounted) {
          setLoadError("Không tìm thấy mẫu thiệp hoặc bạn không có quyền truy cập.");
          setTemplate(null);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchTemplate();

    return () => {
      mounted = false;
    };
  }, [id]);

  const content = useMemo(() => {
    if (loading) {
      return (
        <div className="flex min-h-screen items-center justify-center text-gray-500">
          {/* Đang tải thiệp... */}
        </div>
      );
    }

    if (loadError || !template) {
      return (
        <div className="flex min-h-screen items-center justify-center px-6 text-center text-gray-600">
          {loadError ?? "Không tìm thấy mẫu thiệp."}
        </div>
      );
    }

    return <WeddingInvitation dataJson={template.dataJson} />;
  }, [loadError, loading, template]);

  return content;
}
