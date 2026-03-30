'use client';

import { Empty, Pagination, Dropdown, Spin, message } from 'antd';
import {
  MoreOutlined,
  EditOutlined,
  EyeOutlined,
  DeleteOutlined,
  ShareAltOutlined,
  CopyOutlined,
  SwapOutlined,
  CheckOutlined,
  LinkOutlined,
  MessageOutlined,
} from '@ant-design/icons';
import Image from 'next/image';
import { useState, useCallback } from 'react';

interface CustomerCard {
  id: string;
  slug?: string;
  name?: string;
  customerName?: string;
  groomName?: string;
  brideName?: string;
  eventDate?: string;
  thumbnailUrl?: string;
  status: 'draft' | 'published';
  templateId?: string;
  createdAt?: string;
  previewUrl?: string;
}

interface CardsListProps {
  cards: CustomerCard[];
  loading: boolean;
  total: number;
  page: number;
  limit: number;
  onPageChange: (page: number) => void;
  onEdit: (cardId: string) => void;
  onView: (card: CustomerCard) => void;
  onShare: (card: CustomerCard) => void;
  onDelete: (cardId: string) => void;
  onToggleStatus: (cardId: string, nextStatus: 'draft' | 'published') => void;
  onDuplicate: (cardId: string) => void;
}

const getStatusLabel = (status: string) => {
  return status === 'published' ? 'Đã xuất bản' : 'Nháp';
};

export default function CardsList({
  cards,
  loading,
  total,
  page,
  limit,
  onPageChange,
  onEdit,
  onView,
  onShare,
  onDelete,
  onToggleStatus,
  onDuplicate,
}: CardsListProps) {
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());
  const [shareCard, setShareCard] = useState<CustomerCard | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const showInitialLoading = loading && cards.length === 0;
  const showOverlayLoading = loading && cards.length > 0;

  const handleImageError = (cardId: string) => {
    setFailedImages(prev => new Set(prev).add(cardId));
  };

  const handleCopy = useCallback(async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      message.success('Đã sao chép');
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      message.error('Không thể sao chép');
    }
  }, []);

  if (showInitialLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {Array.from({ length: limit }).map((_, index) => (
          <div key={`skeleton-${index}`} className="rounded-2xl overflow-hidden">
            <div className="aspect-[3/4] bg-gray-100 animate-pulse rounded-2xl" />
            <div className="pt-3 px-1 space-y-2">
              <div className="h-4 bg-gray-100 rounded-lg w-3/4 animate-pulse" />
              <div className="h-3 bg-gray-100 rounded-lg w-1/2 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!loading && cards.length === 0) {
    return (
      <div className="py-20 text-center">
        <Empty description="Chưa có thiệp nào" />
      </div>
    );
  }

  const getMenuItems = (card: CustomerCard) => [
    {
      key: 'edit',
      icon: <EditOutlined />,
      label: 'Chỉnh sửa',
      onClick: () => onEdit(card.id),
    },
    {
      key: 'view',
      icon: <EyeOutlined />,
      label: card.status === 'draft' ? 'Xem trước' : 'Xem thiệp',
      onClick: () => onView(card),
    },
    {
      key: 'greetings',
      icon: <MessageOutlined />,
      label: 'Xem lời chúc',
      disabled: !card.slug?.trim(),
      onClick: () => {
        const s = card.slug?.trim();
        if (!s || typeof window === 'undefined') return;
        window.open(
          `${window.location.origin}/greetings/${encodeURIComponent(s)}`,
          '_blank',
          'noopener,noreferrer',
        );
      },
    },
    {
      key: 'share',
      icon: <ShareAltOutlined />,
      label: 'Chia sẻ',
      onClick: () => onShare(card),
    },
    {
      key: 'duplicate',
      icon: <CopyOutlined />,
      label: 'Nhân bản',
      onClick: () => onDuplicate(card.id),
    },
    {
      key: 'toggle-status',
      icon: <SwapOutlined />,
      label: card.status === 'published' ? 'Chuyển về nháp' : 'Xuất bản',
      onClick: () =>
        onToggleStatus(card.id, card.status === 'published' ? 'draft' : 'published'),
    },
    { type: 'divider' as const },
    {
      key: 'delete',
      icon: <DeleteOutlined />,
      label: 'Xóa',
      danger: true,
      onClick: () => onDelete(card.id),
    },
  ];

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  const getCardTitle = (card: CustomerCard) => {
    if (card.name) return card.name;
    if (card.groomName && card.brideName) return `${card.groomName} & ${card.brideName}`;
    if (card.customerName) return card.customerName;
    return 'Thiệp cưới';
  };

  return (
    <div className="space-y-8">
      <div className="relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {cards.map((card) => {
            const hasThumbnail = card.previewUrl && !failedImages.has(card.id);
            const isPublished = card.status === 'published';

            return (
              <div
                key={card.id}
                className="group cursor-pointer"
                onClick={() => onEdit(card.id)}
              >
                {/* Thumbnail */}
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-gray-100 mb-3">
                  {hasThumbnail ? (
                    <Image
                      src={card.previewUrl!}
                      alt={getCardTitle(card)}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      onError={() => handleImageError(card.id)}
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-300 gap-2">
                      <span className="material-symbols-outlined text-5xl">image</span>
                      <span className="text-xs">Chưa có ảnh</span>
                    </div>
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                  {/* Status badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium backdrop-blur-md ${
                      isPublished
                        ? 'bg-emerald-500/90 text-white'
                        : 'bg-white/80 text-gray-600'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${isPublished ? 'bg-white' : 'bg-gray-400'}`} />
                      {getStatusLabel(card.status)}
                    </span>
                  </div>

                  {/* More menu */}
                  <div
                    className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Dropdown menu={{ items: getMenuItems(card) }} trigger={['click']} placement="bottomRight">
                      <button className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white hover:shadow-md active:scale-95 transition-all duration-150">
                        <MoreOutlined className="text-gray-700" />
                      </button>
                    </Dropdown>
                  </div>

                  {/* Quick actions on hover */}
                  <div
                    className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300 ease-out"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => onEdit(card.id)}
                      className="flex-1 py-2.5 bg-white/95 backdrop-blur-sm rounded-xl text-xs font-medium text-gray-800 shadow-sm hover:bg-white hover:shadow-md active:scale-[0.97] transition-all duration-150 flex items-center justify-center gap-1.5"
                    >
                      <EditOutlined className="text-[13px]" />
                      Chỉnh sửa
                    </button>
                    <button
                      onClick={() => onView(card)}
                      className="py-2.5 px-4 bg-white/95 backdrop-blur-sm rounded-xl text-xs font-medium text-gray-800 shadow-sm hover:bg-white hover:shadow-md active:scale-[0.97] transition-all duration-150 flex items-center justify-center gap-1.5"
                      title={card.status === 'draft' ? 'Xem trước' : 'Xem thiệp'}
                    >
                      <EyeOutlined className="text-[13px]" />
                    </button>
                    <button
                      onClick={() => setShareCard(card)}
                      className="py-2.5 px-4 bg-white/95 backdrop-blur-sm rounded-xl text-xs font-medium text-gray-800 shadow-sm hover:bg-white hover:shadow-md active:scale-[0.97] transition-all duration-150 flex items-center justify-center gap-1.5"
                      title="Chia sẻ"
                    >
                      <ShareAltOutlined className="text-[13px]" />
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="px-1">
                  <h3 className="font-medium text-sm text-gray-900 truncate leading-snug">
                    {getCardTitle(card)}
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {card.eventDate ? formatDate(card.eventDate) : formatDate(card.createdAt)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {showOverlayLoading && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] flex items-center justify-center z-10 rounded-lg">
            <Spin size="large" />
          </div>
        )}
      </div>

      {total > limit && (
        <div className="flex justify-center">
          <Pagination
            current={page}
            pageSize={limit}
            total={total}
            onChange={onPageChange}
            disabled={loading}
            showSizeChanger={false}
          />
        </div>
      )}
      {/* Share popup */}
      {shareCard && (
        <div
          className="fixed top-0 left-0 w-screen h-screen z-[9999] flex items-center justify-center p-4"
          onClick={() => setShareCard(null)}
        >
          <div className="fixed top-0 left-0 w-screen h-screen bg-black/40 backdrop-blur-sm" />
          <div
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-gray-900">Chia sẻ thiệp</h3>
              <button
                onClick={() => setShareCard(null)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            {/* Link thiệp */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-500">Link thiệp</label>
              <div className="flex items-center gap-2">
                <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl min-w-0">
                  <LinkOutlined className="text-gray-400 shrink-0" />
                  <span className="text-sm text-gray-700 truncate">
                    {shareCard.slug?.trim()
                      ? `${typeof window !== 'undefined' ? window.location.origin : ''}/${encodeURIComponent(shareCard.slug.trim())}`
                      : '— Chưa có slug —'}
                  </span>
                </div>
                <button
                  type="button"
                  disabled={!shareCard.slug?.trim()}
                  onClick={() =>
                    shareCard.slug?.trim() &&
                    handleCopy(
                      `${window.location.origin}/${encodeURIComponent(shareCard.slug.trim())}`,
                      'card',
                    )
                  }
                  className={`shrink-0 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 active:scale-[0.97] flex items-center gap-1.5 disabled:opacity-50 disabled:pointer-events-none ${
                    copiedField === 'card'
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {copiedField === 'card' ? <CheckOutlined className="text-xs" /> : <CopyOutlined className="text-xs" />}
                  {copiedField === 'card' ? 'Đã chép' : 'Sao chép'}
                </button>
              </div>
            </div>

            {/* Link lời chúc */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-500">Link danh sách lời chúc</label>
              <div className="flex items-center gap-2">
                <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl min-w-0">
                  <LinkOutlined className="text-gray-400 shrink-0" />
                  <span className="text-sm text-gray-700 truncate">
                    {shareCard.slug?.trim()
                      ? `${typeof window !== 'undefined' ? window.location.origin : ''}/greetings/${encodeURIComponent(shareCard.slug.trim())}`
                      : '— Chưa có slug —'}
                  </span>
                </div>
                <button
                  type="button"
                  disabled={!shareCard.slug?.trim()}
                  onClick={() =>
                    shareCard.slug?.trim() &&
                    handleCopy(
                      `${window.location.origin}/greetings/${encodeURIComponent(shareCard.slug.trim())}`,
                      'guestbook',
                    )
                  }
                  className={`shrink-0 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 active:scale-[0.97] flex items-center gap-1.5 disabled:opacity-50 disabled:pointer-events-none ${
                    copiedField === 'guestbook'
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {copiedField === 'guestbook' ? <CheckOutlined className="text-xs" /> : <CopyOutlined className="text-xs" />}
                  {copiedField === 'guestbook' ? 'Đã chép' : 'Sao chép'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
