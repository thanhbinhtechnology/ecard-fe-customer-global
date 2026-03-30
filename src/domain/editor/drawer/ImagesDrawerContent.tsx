'use client';

import { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '@/stores/store';
import { ImageManagementService } from '@/lib/api/services/ImageManagementService';
import { setImagesList } from '@/stores/editorSlice';
import { formatFileSize } from '@/lib/image-utils';
import UploadImagesModal from './UploadImagesModal';
import ImagePreviewModal from './ImagePreviewModal';
import { useEditorCardId } from '../useEditorCardId';
import { fetchEditorImagesByCard } from '../imageList';

// Quota để mô phỏng như hình (có thể lấy từ API sau)
const QUOTA_GB = 5;
const QUOTA_BYTES = QUOTA_GB * 1_073_741_824; // 5GB

export function ImagesDrawerContent() {
  const dispatch = useDispatch();
  const folder = 'cards';
  const cardId = useEditorCardId();
  const images = useSelector((state: RootState) => state.editor.imagesList);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState('');

  const refreshImages = async () => {
    setIsLoading(true);
    try {
      const mapped = await fetchEditorImagesByCard({ cardId, folder, page: 1, limit: 100 });
      dispatch(setImagesList(mapped));
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-fetch on first mount or when card changes
  useEffect(() => {
    if (images.length === 0) refreshImages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardId]);

  const handleDelete = async (id: string) => {
    setDeletingIds((prev) => new Set(prev).add(id));
    try {
      await ImageManagementService.imageManagementControllerRemove({ id });
      // Optimistic removal
      dispatch(setImagesList(images.filter((img) => img.id !== id)));
    } catch (e) {
      console.error(e);
    } finally {
      setDeletingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return images;
    return images.filter(
      (img) =>
        img.description?.toLowerCase().includes(q) ||
        img.tags?.some((t) => t.toLowerCase().includes(q))
    );
  }, [images, search]);

  // Tính toán stats
  const usedBytes = images.reduce((sum, img) => sum + (img.size || 0), 0);
  const usagePercent = Math.round((usedBytes / QUOTA_BYTES) * 100);
  const remainingBytes = QUOTA_BYTES - usedBytes;

  return (
    <div className="flex-1 flex flex-col overflow-hidden h-full bg-white">
      {/* Upload drop zone section */}
      <div className="px-4 pt-4 pb-3 border-b bg-gradient-to-br from-blue-50 to-blue-50/50 shrink-0">
        <button
          onClick={() => setIsUploadOpen(true)}
          className="w-full p-4 border-2 border-dashed border-blue-300 rounded-xl hover:border-blue-500 hover:bg-blue-50/80 transition-all text-center space-y-2"
        >
          <div className="flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-3xl text-blue-500">cloud_upload</span>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-700">Kéo thả hoặc nhấn để tải lên ảnh</p>
            <p className="text-[10px] text-gray-500 mt-0.5">Hỗ trợ PNG, JPG, WEBP · Tự động optimize</p>
          </div>
          <div className="text-[10px] text-blue-600 font-medium">
            Mở Upload
          </div>
        </button>
      </div>

      {/* Stats section - giống ảnh */}
      {images.length > 0 && (
        <div className="px-4 pt-4 pb-4 border-b bg-gray-50/50 shrink-0 space-y-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-gray-800">Ảnh đã tải lên</h4>
              <span className="text-xs font-semibold text-gray-600">
                {images.length} / 20 ảnh
              </span>
            </div>
            <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full transition-all duration-300"
                style={{ width: `${Math.min((images.length / 20) * 100, 100)}%` }}
              />
            </div>
            <p className="text-[10px] text-gray-500">
              Đã tải: {images.length}/20
            </p>
          </div>

          {/* <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-gray-800">Dung lượng</h4>
              <span className="text-xs font-semibold text-gray-600">
                {formatFileSize(usedBytes)} / {QUOTA_GB}GB
              </span>
            </div>
            <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  usagePercent >= 80
                    ? 'bg-gradient-to-r from-red-500 to-red-400'
                    : 'bg-gradient-to-r from-emerald-500 to-emerald-400'
                }`}
                style={{ width: `${Math.min(usagePercent, 100)}%` }}
              />
            </div>
            <p className="text-[10px] text-gray-500">
              Còn lại: {formatFileSize(remainingBytes)} ({usagePercent}% đã dùng)
            </p>
          </div> */}
        </div>
      )}

      {/* Search bar */}
      {/* <div className="px-4 pt-3 pb-2.5 border-b shrink-0">
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-base leading-none">
            search
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo mô tả, tag..."
            className="w-full pl-8 pr-8 py-2 text-xs border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <span className="material-symbols-outlined text-sm leading-none">close</span>
            </button>
          )}
        </div>
      </div> */}

      {/* Content grid */}
      <div className="flex-1 overflow-auto p-4">
        {isLoading ? (
          /* Skeleton grid */
          <div className="grid grid-cols-3 gap-3">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-xl bg-gray-100 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center py-16 text-center">
            <span className="material-symbols-outlined text-5xl text-gray-200 mb-3">
              {search ? 'search_off' : 'image'}
            </span>
            <p className="text-sm font-medium text-gray-500">
              {search ? 'Không tìm thấy ảnh phù hợp' : 'Chưa có ảnh nào'}
            </p>
            {!search && (
              <p className="text-xs text-gray-400 mt-1">Kéo thả ảnh vào phía trên hoặc nhấn Upload</p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-3">
            {filtered.map((img) => {
              const isDeleting = deletingIds.has(img.id);
              return (
                <div
                  key={img.id}
                  className="group relative rounded-md overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all"
                >
                  {/* Image */}
                  <button
                    className="w-full aspect-square bg-gray-100 overflow-hidden block"
                    onClick={() => setPreviewUrl(img.url)}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.url}
                      alt={img.description || ''}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      loading="lazy"
                    />
                  </button>

                  {/* Description */}
                  {img.description && (
                    <div className="px-2 py-1.5 border-t border-gray-100">
                      <p className="text-[10px] text-gray-500 truncate">{img.description}</p>
                    </div>
                  )}

                  {/* Delete button — visible on hover */}
                  <button
                    onClick={() => handleDelete(img.id)}
                    disabled={isDeleting}
                    title="Xóa ảnh"
                    className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-red-600 transition-all disabled:opacity-70 shadow-sm"
                  >
                    {isDeleting ? (
                      <span className="material-symbols-outlined animate-spin" style={{ fontSize: 12 }}>
                        sync
                      </span>
                    ) : (
                      <span className="material-symbols-outlined" style={{ fontSize: 12 }}>
                        close
                      </span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating action bar */}
      {/* {images.length > 0 && (
        <div className="px-4 py-3 border-t bg-white shrink-0 flex items-center justify-between">
          <div className="text-xs text-gray-600 font-medium">
            {filtered.length === images.length
              ? `${images.length} ảnh`
              : `${filtered.length}/${images.length} ảnh`}
          </div>
          <button
            onClick={refreshImages}
            disabled={isLoading}
            title="Làm mới"
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors disabled:opacity-40"
          >
            <span className={`material-symbols-outlined text-base leading-none ${isLoading ? 'animate-spin' : ''}`}>
              refresh
            </span>
          </button>
        </div>
      )} */}

      <UploadImagesModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUploaded={async () => {
          setIsUploadOpen(false);
          await refreshImages();
        }}
        tags={[folder]}
        folder={folder}
      />

      <ImagePreviewModal
        isOpen={!!previewUrl}
        imageUrl={previewUrl}
        onClose={() => setPreviewUrl(null)}
      />
    </div>
  );
}
