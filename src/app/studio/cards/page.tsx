'use client';

import { useState, useEffect } from 'react';
import { message } from 'antd';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/layout/Sidebar';
import StudioHeader from '@/components/layout/StudioHeader';
import CardsFilter from '@/domain/studio/CardsFilter';
import CardsList from '@/domain/studio/CardsList';
import { CustomerCardsService } from '@/lib/api/services/CustomerCardsService';
import CreateCardModal from '@/domain/studio/CreateCardModal';

interface CustomerCard {
  id: string;
  slug?: string;
  customerName?: string;
  groomName?: string;
  brideName?: string;
  eventDate?: string;
  thumbnailUrl?: string;
  status: 'draft' | 'published';
  templateId?: string;
  createdAt?: string;
}

export default function CardsPage() {
  const router = useRouter();
  const [cards, setCards] = useState<CustomerCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<'all' | 'draft' | 'published'>('all');
  const [createOpen, setCreateOpen] = useState(false);

  const LIMIT = 9;

  // Fetch cards
  const fetchCards = async (pageNum: number, searchQuery: string, statusFilter: string) => {
    try {
      setLoading(true);
      const response = await CustomerCardsService.customerCardControllerFindAllCustomerCards({
        page: pageNum,
        limit: LIMIT,
        search: searchQuery || undefined,
        status: statusFilter !== 'all' ? (statusFilter as any) : undefined,
      });

      // Handle API response structure
      const data = response.data?.items || response.data || [];
      const totalCount = response.data?.total || response.data?.meta?.total || data.length;

      setCards(Array.isArray(data) ? data : []);
      setTotal(totalCount);
    } catch (error) {
      console.error('Failed to fetch cards:', error);
      message.error('Không thể tải danh sách thiệp');
      setCards([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  // Load cards when filter changes
  useEffect(() => {
    fetchCards(1, search, status);
    setPage(1);
  }, [search, status]);

  // Handlers
  const handleSearchChange = (value: string) => {
    setSearch(value);
  };

  const handleStatusChange = (value: 'all' | 'draft' | 'published') => {
    setStatus(value);
  };

  const handleReset = () => {
    setSearch('');
    setStatus('all');
  };

  const handleCreateNew = () => {
    setCreateOpen(true);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    fetchCards(newPage, search, status);
  };

  const handleEdit = (cardId: string) => {
    router.push(`/studio/card/${cardId}`);
  };

  const resolveCardSlug = (card: CustomerCard) => card.slug?.trim() || '';

  const handleView = (card: CustomerCard) => {
    const openInNewTab = (url: string) => {
      window.open(url, '_blank', 'noopener,noreferrer');
    };

    const slug = resolveCardSlug(card);
    if (!slug) {
      message.warning('Thiệp chưa có slug. Hãy mở chỉnh sửa và đặt đường dẫn (slug) trong phần Widgets.');
      return;
    }

    if (card.status === 'draft') {
      openInNewTab(`/cards/preview/${encodeURIComponent(slug)}`);
      return;
    }

    openInNewTab(`/${encodeURIComponent(slug)}`);
  };

  const handleShare = (card: CustomerCard) => {
    const slug = resolveCardSlug(card);
    if (!slug) {
      message.warning('Thiệp chưa có slug để chia sẻ.');
      return;
    }
    const shareUrl = `${window.location.origin}/${encodeURIComponent(slug)}`;
    navigator.clipboard.writeText(shareUrl);
    message.success('Đã sao chép link chia sẻ vào clipboard');
  };

  const handleDelete = async (cardId: string) => {
    if (!window.confirm('Bạn chắc chắn muốn xóa thiệp này?')) {
      return;
    }

    try {
      setLoading(true);
      await CustomerCardsService.customerCardControllerRemoveCustomerCard({
        id: cardId,
      });
      message.success('Xóa thiệp thành công');
      fetchCards(page, search, status);
    } catch (error) {
      console.error('Failed to delete card:', error);
      message.error('Không thể xóa thiệp');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (cardId: string, nextStatus: 'draft' | 'published') => {
    try {
      setLoading(true);
      await CustomerCardsService.customerCardControllerUpdateCustomerCard({
        id: cardId,
        requestBody: { status: nextStatus } as any,
      });
      message.success(
        nextStatus === 'published' ? 'Đã xuất bản thiệp' : 'Đã chuyển thiệp về nháp'
      );
      fetchCards(page, search, status);
    } catch (error) {
      console.error('Failed to update card status:', error);
      message.error('Không thể cập nhật trạng thái thiệp');
    } finally {
      setLoading(false);
    }
  };

  const handleDuplicate = async (cardId: string) => {
    try {
      setLoading(true);
      await CustomerCardsService.customerCardControllerDuplicateCustomerCard({ id: cardId });
      message.success('Nhân bản thiệp thành công');
      fetchCards(page, search, status);
    } catch (error) {
      console.error('Failed to duplicate card:', error);
      message.error('Không thể nhân bản thiệp');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-background-light overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <StudioHeader title="" />
        <div className="max-w-7xl mx-auto p-4 lg:p-6">
          <CardsFilter
            search={search}
            status={status}
            onSearchChange={handleSearchChange}
            onStatusChange={handleStatusChange}
            onCreateNew={handleCreateNew}
          />

          <CardsList
            cards={cards}
            loading={loading}
            total={total}
            page={page}
            limit={LIMIT}
            onPageChange={handlePageChange}
            onEdit={handleEdit}
            onView={handleView}
            onShare={handleShare}
            onDelete={handleDelete}
            onToggleStatus={handleToggleStatus}
            onDuplicate={handleDuplicate}
          />

          <CreateCardModal
            open={createOpen}
            onClose={() => setCreateOpen(false)}
            onCreated={() => {
              setCreateOpen(false);
            }}
          />
        </div>
      </main>
    </div>
  );
}
