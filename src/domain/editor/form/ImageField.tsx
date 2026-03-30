'use client';

import { message } from 'antd';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Image from 'next/image';
import type { FormFieldProps } from './types';
import ImageSelectionModal from '../drawer/ImageSelectionModal';
import type { RootState } from '@/stores/store';
import { useEditorDrawer } from '../EditorDrawerContext';
import CropImageModal from '../drawer/CropImageModal';
import { useEditorCardId } from '../useEditorCardId';
import { fetchEditorImagesByCard } from '../imageList';
import { ImageManagementService } from '@/lib/api/services/ImageManagementService';
import { setImagesList } from '@/stores/editorSlice';
import type { AppDispatch } from '@/stores/store';

export function ImageField({ label, required, value, placeholder, onChange }: FormFieldProps<string>) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCropOpen, setIsCropOpen] = useState(false);
  const [isCropSaving, setIsCropSaving] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const cardId = useEditorCardId();
  const imagesList = useSelector((state: RootState) => state.editor.imagesList);
  const drawer = useEditorDrawer();

  const selectedImage = imagesList.find((img) => img.url === value);
  const currentImageUrl = selectedImage?.url || value;

  const refreshImagesList = async () => {
    const mapped = await fetchEditorImagesByCard({ cardId, folder: 'cards', page: 1, limit: 100 });
    dispatch(setImagesList(mapped));
    return mapped;
  };

  const handleOpenImageLibrary = () => {
    drawer?.openDrawer('images');
    if (imagesList.length > 0) {
      setIsModalOpen(true);
      return;
    }
    message.info('Chưa có ảnh trong kho, hãy tải ảnh ở panel Hình ảnh trước.');
  };

  const handleStartCrop = () => {
    if (!currentImageUrl) return;
    setIsCropOpen(true);
  };

  const handleCropSave = async (blob: Blob, mimeType: string) => {
    if (!currentImageUrl) return;
    setIsCropSaving(true);
    try {
      const ext = mimeType === 'image/png' ? 'png' : 'jpg';
      const croppedFile = new File([blob], `cropped-${Date.now()}.${ext}`, {
        type: mimeType || 'image/jpeg',
      });

      const uploadRes: any = await ImageManagementService.imageManagementControllerUploadImage({
        formData: {
          file: croppedFile,
          cardId,
          folder: 'cards',
          tags: ['cards'],
          description: 'Cropped from sidebar',
        },
      });

      const uploadedUrl =
        uploadRes?.data?.url ||
        uploadRes?.data?.secureUrl ||
        uploadRes?.data?.imageUrl ||
        uploadRes?.url ||
        uploadRes?.secureUrl ||
        uploadRes?.imageUrl;

      const latestImages = await refreshImagesList();
      const fallbackUrl = latestImages?.[0]?.url;

      onChange(uploadedUrl || fallbackUrl || currentImageUrl);
      setIsCropOpen(false);
      message.success('Đã cắt và cập nhật ảnh thành công');
    } catch (e) {
      console.error(e);
      message.error('Không thể cắt ảnh lúc này. Vui lòng thử lại');
    } finally {
      setIsCropSaving(false);
    }
  };

  return (
    <>
      <div className="space-y-2">
        {label && (
          <label className="text-xs font-medium text-gray-500">
            {label}{required && <span className="text-red-400 ml-0.5">*</span>}
          </label>
        )}

        {currentImageUrl ? (
          <div className="space-y-2">
            <button
              type="button"
              onClick={handleOpenImageLibrary}
              className="group relative w-full aspect-video rounded-xl overflow-hidden border border-gray-200 hover:border-gray-300 transition-colors"
              title="Nhấn để đổi ảnh"
            >
              <Image
                src={currentImageUrl}
                alt={selectedImage?.description || 'Ảnh'}
                fill
                className="object-cover"
                sizes="300px"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-xs font-medium bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                  Đổi ảnh
                </span>
              </div>
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleStartCrop}
                disabled={isCropSaving}
                className="flex-1 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 active:scale-[0.97] transition-all disabled:opacity-50"
              >
                {isCropSaving ? 'Đang cắt...' : 'Cắt ảnh'}
              </button>
              <button
                type="button"
                onClick={() => onChange('')}
                className="py-1.5 px-3 text-xs font-medium text-red-500 bg-red-50 rounded-lg hover:bg-red-100 active:scale-[0.97] transition-all"
              >
                Xoá
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleOpenImageLibrary}
            className="w-full py-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-gray-300 hover:bg-gray-50 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl text-gray-300 block mb-1">add_photo_alternate</span>
            <span className="text-xs text-gray-400">Chọn ảnh</span>
          </button>
        )}
      </div>

      <ImageSelectionModal
        isOpen={isModalOpen}
        images={imagesList}
        selectedIds={value ? (imagesList.find((img) => img.url === value)?.id ? [imagesList.find((img) => img.url === value)!.id] : []) : []}
        multiSelect={false}
        onConfirm={(selectedIds) => {
          const selectedImg = imagesList.find((img) => img.id === selectedIds[0]);
          onChange(selectedImg?.url ?? '');
          setIsModalOpen(false);
        }}
        onCancel={() => setIsModalOpen(false)}
      />

      {currentImageUrl && (
        <CropImageModal
          isOpen={isCropOpen}
          imageSrc={currentImageUrl}
          initialMimeType={selectedImage?.url?.endsWith('.png') ? 'image/png' : 'image/jpeg'}
          onClose={() => setIsCropOpen(false)}
          onSave={handleCropSave}
        />
      )}
    </>
  );
}
