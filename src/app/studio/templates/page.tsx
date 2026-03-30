'use client';

import { useState, useEffect } from 'react';
import { message } from 'antd';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/stores/store';
import Sidebar from '@/components/layout/Sidebar';
import StudioHeader from '@/components/layout/StudioHeader';
import TemplatesFilter from '@/domain/studio/TemplatesFilter';
import TemplatesList from '@/domain/studio/TemplatesList';
import { CardTemplatesService } from '@/lib/api/services/CardTemplatesService';

interface CardTemplate {
  id: string;
  name: string;
  description?: string;
  thumbnailUrl?: string;
  status: 'draft' | 'published' | 'archived';
  category?: string;
  visibility?: 'public' | 'business_private';
  createdAt?: string;
}

export default function TemplatesPage() {
  const router = useRouter();
  const user = useSelector((state: RootState) => state.auth.user);
  const [templates, setTemplates] = useState<CardTemplate[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<'all' | 'draft' | 'published' | 'archived'>('all');

  const LIMIT = 9;

  // Fetch templates
  const fetchTemplates = async (pageNum: number, searchQuery: string, statusFilter: string) => {
    try {
      setLoading(true);
      const response = await CardTemplatesService.cardTemplateControllerFindAll({
        page: pageNum,
        limit: LIMIT,
        businessId: user?.businessId,
        search: searchQuery || undefined,
        status: statusFilter !== 'all' ? (statusFilter as any) : undefined,
      });

      // Handle API response structure
      const data = response.data.items || [];
      const totalCount = response.data.total || response.data.meta?.total || data.length;

      setTemplates(Array.isArray(data) ? data : []);
      setTotal(totalCount);
    } catch (error) {
      console.error('Failed to fetch templates:', error);
      message.error('Không thể tải danh sách mẫu thiệp');
      setTemplates([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  // Load templates when filter changes
  useEffect(() => {
    fetchTemplates(1, search, status);
    setPage(1);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, status, user?.businessId]);

  // Handlers
  const handleSearchChange = (value: string) => {
    setSearch(value);
  };

  const handleStatusChange = (value: 'all' | 'draft' | 'published' | 'archived') => {
    setStatus(value);
  };

  const handleReset = () => {
    setSearch('');
    setStatus('all');
  };

  const handleCreateNew = () => {
    router.push('/studio/template/new');
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    fetchTemplates(newPage, search, status);
  };

  const handleEdit = (templateId: string) => {
    router.push(`/studio/template/${templateId}`);
  };

  const handleView = (templateId: string) => {
    window.open(`/templates/preview/${templateId}`, '_blank', 'noopener,noreferrer');
  };

  const handleDuplicate = async (templateId: string) => {
    try {
      setLoading(true);
      await CardTemplatesService.cardTemplateControllerDuplicate({
        id: templateId,
      });
      message.success('Nhân bản mẫu thiệp thành công');
      fetchTemplates(page, search, status);
    } catch (error) {
      console.error('Failed to duplicate template:', error);
      message.error('Không thể nhân bản mẫu thiệp');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (templateId: string) => {
    if (!window.confirm('Bạn chắc chắn muốn xóa mẫu thiệp này?')) {
      return;
    }

    try {
      setLoading(true);
      await CardTemplatesService.cardTemplateControllerRemove({
        id: templateId,
      });
      message.success('Xóa mẫu thiệp thành công');
      fetchTemplates(page, search, status);
    } catch (error) {
      console.error('Failed to delete template:', error);
      message.error('Không thể xóa mẫu thiệp');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (
    templateId: string,
    nextStatus: 'draft' | 'published'
  ) => {
    try {
      setLoading(true);
      await CardTemplatesService.cardTemplateControllerUpdate({
        id: templateId,
        requestBody: { status: nextStatus } as any,
      });
      message.success(
        nextStatus === 'published' ? 'Đã xuất bản mẫu thiệp' : 'Đã chuyển mẫu thiệp về nháp'
      );
      fetchTemplates(page, search, status);
    } catch (error) {
      console.error('Failed to update template status:', error);
      message.error('Không thể cập nhật trạng thái mẫu thiệp');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-background-light overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <StudioHeader title="Mẫu thiệp" />
        <div className="max-w-7xl mx-auto p-4 lg:p-6">
          <TemplatesFilter
            search={search}
            status={status}
            onSearchChange={handleSearchChange}
            onStatusChange={handleStatusChange}
            onReset={handleReset}
            onCreateNew={handleCreateNew}
            businessSlug={user?.slug}
          />

          <TemplatesList
            templates={templates}
            loading={loading}
            total={total}
            page={page}
            limit={LIMIT}
            onPageChange={handlePageChange}
            onEdit={handleEdit}
            onView={handleView}
            onDuplicate={handleDuplicate}
            onDelete={handleDelete}
            onToggleStatus={handleToggleStatus}
          />
        </div>
      </main>
    </div>
  );
}
