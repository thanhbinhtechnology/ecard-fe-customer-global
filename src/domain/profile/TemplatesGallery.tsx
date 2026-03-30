'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Tabs, Empty, Pagination, Skeleton } from 'antd';
import { HeartOutlined } from '@ant-design/icons';
import { CardTemplatesService } from '@/lib/api/services/CardTemplatesService';

interface CardTemplate {
  id: string;
  name: string;
  description?: string;
  thumbnailUrl?: string;
  category?: string;
  createdAt?: string;
}

interface TemplatesGalleryProps {
  businessId: string;
}

const PAGE_SIZE = 12;

export default function TemplatesGallery({ businessId }: TemplatesGalleryProps) {
  const [activeTab, setActiveTab] = useState('wedding');
  const [templates, setTemplates] = useState<CardTemplate[]>([]);
  const [page, setPage] = useState(1);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);

  const handleTemplateClick = (templateId: string) => {
    window.open(`/profile/template/${templateId}`, '_blank');
  };

  const fetchTemplates = useCallback(
    async (nextPage: number) => {
      if (!businessId) return;

      try {
        setLoading(true);

        const response = await CardTemplatesService.cardTemplateControllerFindAll({
          businessId,
          status: 'published',
          page: nextPage,
          limit: PAGE_SIZE,
        });

        const payload: any = (response as any)?.data ?? response;
        const data = payload?.data ?? payload;
        const items = (data?.items ?? []) as CardTemplate[];
        const totalCount = Number(data?.total ?? data?.meta?.total ?? items.length);

        setTemplates(items);
        setTotal(Number.isFinite(totalCount) ? totalCount : items.length);
      } catch (error) {
        console.error('Failed to fetch templates:', error);
        setTemplates([]);
        setTotal(0);
      } finally {
        setInitialLoading(false);
        setLoading(false);
      }
    },
    [businessId]
  );

  useEffect(() => {
    setPage(1);
    setTemplates([]);
    setTotal(0);
    setInitialLoading(true);
  }, [businessId]);

  useEffect(() => {
    if (!businessId) return;
    fetchTemplates(page);
  }, [businessId, page, fetchTemplates]);

  const skeletonItems = useMemo(() => Array.from({ length: 8 }), []);

  const tabItems = [
    {
      key: 'wedding',
      label: (
        <span className="flex items-center gap-2 px-2 md:px-4">
          <HeartOutlined />
          <span className="hidden sm:inline">Thiệp cưới online</span>
          <span className="sm:hidden">Thiệp cưới</span>
        </span>
      ),
    },
  ];

  if (initialLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {skeletonItems.map((_, index) => (
            <div key={index} className="rounded-lg border border-gray-200 overflow-hidden">
              <Skeleton.Image active className="!w-full !h-[260px]" />
              <div className="p-3 md:p-4">
                <Skeleton active paragraph={{ rows: 2 }} title={{ width: '80%' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={tabItems}
        className="px-4 md:px-8"
        size="large"
      />

      <div className="px-4 md:px-8 pb-6 md:pb-8">
        {templates.length === 0 ? (
          <Empty
            description="Chưa có mẫu thiệp nào"
            className="py-12"
          />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {templates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => handleTemplateClick(template.id)}
                  className="group cursor-pointer bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg hover:border-blue-400 transition-all duration-300"
                >
                  {/* Template Thumbnail */}
                  <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
                    {template.thumbnailUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={template.thumbnailUrl}
                        alt={template.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
                        <HeartOutlined className="text-6xl text-gray-300" />
                      </div>
                    )}

                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
                      <button className="opacity-0 group-hover:opacity-100 bg-white text-blue-600 px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 text-sm md:text-base">
                        Xem chi tiết
                      </button>
                    </div>
                  </div>

                  {/* Template Info */}
                  <div className="p-3 md:p-4">
                    <h3 className="font-semibold text-gray-900 text-sm md:text-base line-clamp-2 mb-1 group-hover:text-blue-600 transition-colors">
                      {template.name}
                    </h3>
                    {template.description && (
                      <p className="text-xs md:text-sm text-gray-500 line-clamp-2">
                        {template.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {loading && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={`loading-${index}`} className="rounded-lg border border-gray-200 overflow-hidden">
                    <Skeleton.Image active className="!w-full !h-[260px]" />
                    <div className="p-3 md:p-4">
                      <Skeleton active paragraph={{ rows: 2 }} title={{ width: '80%' }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 flex justify-center">
              <Pagination
                current={page}
                pageSize={PAGE_SIZE}
                total={total}
                onChange={(nextPage) => setPage(nextPage)}
                disabled={loading}
                showSizeChanger={false}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
