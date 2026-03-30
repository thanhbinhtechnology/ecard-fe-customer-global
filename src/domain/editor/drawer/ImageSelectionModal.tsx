'use client';

import { Modal, Empty, Checkbox, Button, Input } from 'antd';
import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';

export interface ManagedImage {
  id: string;
  url: string;
  publicId?: string;
  description?: string;
  tags?: string[];
  createdAt?: string;
}

interface ImageSelectionModalProps {
  isOpen: boolean;
  images: ManagedImage[];
  selectedIds: string[];
  multiSelect?: boolean;
  onConfirm: (selectedIds: string[]) => void;
  onCancel: () => void;
}

export default function ImageSelectionModal({
  isOpen,
  images,
  selectedIds,
  multiSelect = false,
  onConfirm,
  onCancel,
}: ImageSelectionModalProps) {
  const [localSelectedIds, setLocalSelectedIds] = useState<string[]>(selectedIds);
  const [search, setSearch] = useState('');

  // Sync selection state each time the modal opens
  useEffect(() => {
    if (isOpen) {
      setLocalSelectedIds(selectedIds);
      setSearch('');
    }
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  const filteredImages = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return images;
    return images.filter(
      (img) =>
        img.description?.toLowerCase().includes(q) ||
        img.tags?.some((t) => t.toLowerCase().includes(q))
    );
  }, [images, search]);

  const handleToggle = (id: string) => {
    if (multiSelect) {
      setLocalSelectedIds((prev) =>
        prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
      );
    } else {
      setLocalSelectedIds([id]);
    }
  };

  const handleConfirm = () => {
    onConfirm(localSelectedIds);
    onCancel();
  };

  const selectionLabel = localSelectedIds.length > 0
    ? ` — đã chọn ${localSelectedIds.length}`
    : '';

  return (
    <Modal
      title={`${multiSelect ? 'Chọn nhiều ảnh' : 'Chọn ảnh'}${selectionLabel}`}
      open={isOpen}
      onCancel={() => {
        setLocalSelectedIds(selectedIds);
        onCancel();
      }}
      width={860}
      footer={[
        <Button key="cancel" onClick={() => {
          setLocalSelectedIds(selectedIds);
          onCancel();
        }}>
          Hủy
        </Button>,
        <Button key="confirm" type="primary" onClick={handleConfirm}>
          Xác nhận {localSelectedIds.length > 0 ? `(${localSelectedIds.length})` : ''}
        </Button>,
      ]}
    >
      {/* Search bar */}
      <div className="mb-4">
        <Input
          prefix={<span className="material-symbols-outlined text-gray-400" style={{ fontSize: 16 }}>search</span>}
          placeholder="Tìm theo mô tả, tag..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          allowClear
        />
      </div>

      {images.length === 0 ? (
        <Empty description="Chưa có ảnh nào được upload" />
      ) : filteredImages.length === 0 ? (
        <Empty description="Không tìm thấy ảnh phù hợp" />
      ) : (
        <div className="grid grid-cols-4 gap-4 max-h-[500px] overflow-y-auto">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="relative aspect-square cursor-pointer group rounded border border-gray-200 hover:border-blue-400 overflow-hidden"
              onClick={() => handleToggle(image.id)}
            >
              <Image
                src={image.url}
                alt={image.description || 'Ảnh'}
                fill
                className="w-full h-full object-cover"
                sizes="100px"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
                <Checkbox
                  checked={localSelectedIds.includes(image.id)}
                  onClick={(e) => e.stopPropagation()}
                  onChange={() => handleToggle(image.id)}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}
