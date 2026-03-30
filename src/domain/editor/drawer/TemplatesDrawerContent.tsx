'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Empty, message, Skeleton, Tag } from 'antd';
import { EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { CustomerCardsService } from '@/lib/api/services/CustomerCardsService';

type TemplateItem = {
  id: string;
  name: string;
  description?: string;
  thumbnailUrl?: string;
  dataJson?: Record<string, any>;
  status?: string;
};

const PAGE_SIZE = 8;

const normalizeTemplateItems = (raw: any): { items: TemplateItem[]; total: number } => {
  const root = raw?.data ?? raw ?? {};
  const candidates = root?.items ?? root?.data ?? root?.results ?? [];
  const items = Array.isArray(candidates) ? candidates : [];

  return {
    items: items
      .filter((item: any) => String(item?.status ?? '').toLowerCase() === 'published')
      .map((item: any) => ({
        id: String(item?.id ?? ''),
        name: String(item?.name ?? 'Untitled template'),
        description: item?.description ? String(item.description) : '',
        thumbnailUrl: item?.previewUrl || item?.thumbnailUrl || item?.thumbnail_url || undefined,
        dataJson: item?.dataJson ?? item?.data_json ?? {},
        status: item?.status,
      })),
    total: Number(root?.total ?? root?.meta?.total ?? items.length ?? 0),
  };
};

export function TemplatesDrawerContent() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isFetchingRef = useRef(false);
  const requestedPagesRef = useRef<Set<number>>(new Set());
  const cooldownUntilRef = useRef(0);
  const [templates, setTemplates] = useState<TemplateItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [creatingId, setCreatingId] = useState<string | null>(null);

  const fetchPage = useCallback(async (nextPage: number) => {
    const now = Date.now();
    if (now < cooldownUntilRef.current) return;
    if (isFetchingRef.current) return;
    if (requestedPagesRef.current.has(nextPage)) return;

    isFetchingRef.current = true;
    requestedPagesRef.current.add(nextPage);
    setLoading(true);

    try {
      const res = await CustomerCardsService.customerCardControllerFindAllCustomerCards({
        page: nextPage,
        limit: PAGE_SIZE,
        status: 'published',
      });

      const { items, total } = normalizeTemplateItems(res);

      setTemplates((prev) => {
        const merged = nextPage === 1 ? items : [...prev, ...items];
        const unique = Array.from(new Map(merged.map((t) => [t.id, t])).values());
        setHasMore(unique.length < total && items.length > 0);
        return unique;
      });

      setPage(nextPage);
    } catch (error: any) {
      console.error(error);
      requestedPagesRef.current.delete(nextPage);

      // Backend throttling: add a short cooldown then allow retry.
      if (error?.response?.status === 429) {
        cooldownUntilRef.current = Date.now() + 2500;
        message.warning('Đang tải nhanh quá, vui lòng chờ một chút...');
        return;
      }

      message.error('Không thể tải danh sách mẫu thiệp.');
    } finally {
      isFetchingRef.current = false;
      setLoading(false);
      setInitialLoading(false);
    }
  }, []);

  useEffect(() => {
    requestedPagesRef.current.clear();
    cooldownUntilRef.current = 0;
    setTemplates([]);
    setPage(1);
    setHasMore(true);
    setInitialLoading(true);
    fetchPage(1);
  }, [fetchPage]);

  const handleScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el || !hasMore || isFetchingRef.current) return;
    if (Date.now() < cooldownUntilRef.current) return;

    const threshold = 120;
    const reachedBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - threshold;
    if (reachedBottom) {
      fetchPage(page + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchPage, hasMore, loading, page]);

  const handleUseTemplate = async (template: TemplateItem) => {
    setCreatingId(template.id);
    try {
      const detailRes: any = await CustomerCardsService.customerCardControllerFindOneCustomerCard({ id: template.id });
      const detail = detailRes?.data ?? detailRes ?? {};

      const response: any = await CustomerCardsService.customerCardControllerCreateCustomerCard({
        requestBody: {
          name: `${template.name || 'Thiệp mới'} (bản sao)`,
          status: 'draft',
          previewUrl: detail?.previewUrl || template.thumbnailUrl,
          dataJson: detail?.dataJson || template.dataJson || {},
        } as any,
      });

      const raw = response?.data ?? response ?? {};
      const newCardId = String(raw?.id ?? '').trim();

      if (!newCardId) {
        throw new Error('Không nhận được ID card mới từ server.');
      }

      message.success('Đã tạo thiệp từ mẫu thành công.');
      router.push(`/studio/card/${newCardId}`);
    } catch (error: any) {
      console.error(error);
      message.error(error?.message || 'Không thể tạo thiệp từ mẫu.');
    } finally {
      setCreatingId(null);
    }
  };

  const skeletonCards = useMemo(() => Array.from({ length: 4 }), []);

  return (
    <div ref={containerRef} onScroll={handleScroll} className="h-full overflow-y-auto p-4">
      {initialLoading ? (
        <div className="grid grid-cols-1 gap-3">
          {skeletonCards.map((_, idx) => (
            <div key={`tpl-skeleton-${idx}`} className="rounded-xl border border-gray-200 bg-white p-3">
              <Skeleton.Image active className="!h-[120px] !w-full" />
              <Skeleton active paragraph={{ rows: 2 }} className="mt-3" title={{ width: '70%' }} />
            </div>
          ))}
        </div>
      ) : templates.length === 0 ? (
        <div className="flex min-h-[280px] items-center justify-center">
          <Empty description="Chưa có mẫu thiệp khả dụng" />
        </div>
      ) : (
        <div className="space-y-3 pb-6">
          {templates.map((template) => (
            <div key={template.id} className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="relative aspect-[16/8] w-full overflow-hidden bg-gray-100">
                {template.thumbnailUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={template.thumbnailUrl}
                    alt={template.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-gray-400">Không có thumbnail</div>
                )}
                {/* <Tag className="!absolute right-2 top-2 !m-0">Thiệp mẫu</Tag> */}
              </div>

              <div className="p-3">
                <div className="mb-1 text-sm font-semibold text-gray-800 line-clamp-1">{template.name}</div>
                <div className="mb-3 text-xs text-gray-500 line-clamp-2">{template.description || 'Thiệp đã xuất bản dùng làm mẫu để tạo nhanh bản nháp mới.'}</div>

                <div className="flex gap-2">
                  <Button
                    size="middle"
                    type="default"
                    icon={<EyeOutlined />}
                    onClick={() => window.open(`/${template.id}`, '_blank', 'noopener,noreferrer')}
                    className="!h-9 !rounded-xl !border-gray-200 !bg-white !px-3 !font-medium !text-gray-700 hover:!border-sky-300 hover:!text-sky-600"
                  >
                    Xem mẫu
                  </Button>
                  <Button
                    type="primary"
                    size="middle"
                    icon={<PlusOutlined />}
                    loading={creatingId === template.id}
                    onClick={() => handleUseTemplate(template)}
                    className="!h-9 !rounded-xl !border-0 !bg-gradient-to-r !from-sky-500 !to-cyan-500 !px-3 !font-semibold !shadow-[0_8px_16px_rgba(6,182,212,0.25)] hover:!from-sky-600 hover:!to-cyan-600"
                  >
                    Dùng mẫu này
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="rounded-xl border border-gray-200 bg-white p-3">
              <Skeleton active paragraph={{ rows: 2 }} title={{ width: '65%' }} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
