'use client';

import { message } from 'antd';
import { ScissorOutlined, SwapOutlined, DeleteOutlined } from '@ant-design/icons';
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

export function ImagesField({ label, required, value, placeholder, onChange }: FormFieldProps<string[]>) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCropOpen, setIsCropOpen] = useState(false);
  const [cropImageUrl, setCropImageUrl] = useState<string | null>(null);
  const [isCropSaving, setIsCropSaving] = useState(false);
  const [imageUrlToReplace, setImageUrlToReplace] = useState<string | null>(null);
  const dispatch = useDispatch<AppDispatch>();
  const cardId = useEditorCardId();
  const imagesList = useSelector((state: RootState) => state.editor.imagesList);
  const drawer = useEditorDrawer();

  const safeValue = Array.isArray(value) ? value : [];
  const selectedImages = safeValue.map((url) => {
    const hit = imagesList.find((img) => img.url === url);
    return { id: hit?.id || url, url, description: hit?.description };
  });

  const refreshImagesList = async () => {
    const mapped = await fetchEditorImagesByCard({ cardId, folder: 'cards', page: 1, limit: 100 });
    dispatch(setImagesList(mapped));
    return mapped;
  };

  const handleOpenPicker = () => {
    setImageUrlToReplace(null);
    drawer?.openDrawer('images');
    if (imagesList.length > 0) {
      setIsModalOpen(true);
    }
  };

  const handleStartCrop = (imageUrl: string) => {
    setCropImageUrl(imageUrl);
    setIsCropOpen(true);
  };

  const handleCropSave = async (blob: Blob, mimeType: string) => {
    if (!cropImageUrl) return;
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

      const newUrls = safeValue.map((url) =>
        url === cropImageUrl ? (uploadedUrl || fallbackUrl || cropImageUrl) : url
      );
      onChange(newUrls);
      setIsCropOpen(false);
      message.success('Đã cắt và cập nhật ảnh thành công');
    } catch (e) {
      console.error(e);
      message.error('Không thể cắt ảnh lúc này. Vui lòng thử lại');
    } finally {
      setIsCropSaving(false);
    }
  };

  const handleRemoveImage = (imageUrl: string) => {
    onChange(safeValue.filter((imgUrl) => imgUrl !== imageUrl));
  };

  const handleChangeImage = (oldImageUrl: string, newImageUrl: string) => {
    onChange(safeValue.map((url) => (url === oldImageUrl ? newImageUrl : url)));
  };

  return (
    <>
      <div className="space-y-2">
        {label && (
          <label className="text-xs font-medium text-gray-500">
            {label}{required && <span className="text-red-400 ml-0.5">*</span>}
          </label>
        )}

        {selectedImages.length > 0 ? (
          <div className="space-y-2">
            <div className="grid grid-cols-3 gap-2">
              {selectedImages.map((img) => (
                <div
                  key={img.id}
                  className="group relative aspect-square rounded-xl overflow-hidden border border-gray-200 hover:border-gray-300 transition-colors"
                >
                  <Image
                    src={img.url}
                    alt={img.description || 'Ảnh'}
                    fill
                    className="object-cover"
                    sizes="100px"
                  />

                  {/* Hover overlay with actions */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => handleStartCrop(img.url)}
                      className="w-7 h-7 rounded-full bg-white/90 text-gray-700 flex items-center justify-center shadow-sm hover:bg-white active:scale-95 transition-all"
                      title="Cắt ảnh"
                    >
                      <ScissorOutlined style={{ fontSize: 11 }} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setImageUrlToReplace(img.url);
                        drawer?.openDrawer('images');
                        setIsModalOpen(true);
                      }}
                      className="w-7 h-7 rounded-full bg-white/90 text-gray-700 flex items-center justify-center shadow-sm hover:bg-white active:scale-95 transition-all"
                      title="Đổi ảnh"
                    >
                      <SwapOutlined style={{ fontSize: 11 }} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(img.url)}
                      className="w-7 h-7 rounded-full bg-white/90 text-red-500 flex items-center justify-center shadow-sm hover:bg-white active:scale-95 transition-all"
                      title="Xoá"
                    >
                      <DeleteOutlined style={{ fontSize: 11 }} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleOpenPicker}
              className="w-full py-2 text-xs font-medium text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 active:scale-[0.97] transition-all"
            >
              Thay đổi ảnh
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleOpenPicker}
            className="w-full py-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-gray-300 hover:bg-gray-50 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl text-gray-300 block mb-1">photo_library</span>
            <span className="text-xs text-gray-400">Chọn ảnh</span>
          </button>
        )}
      </div>

      <ImageSelectionModal
        isOpen={isModalOpen}
        images={imagesList}
        selectedIds={
          imageUrlToReplace
            ? [selectedImages.find((img) => img.url === imageUrlToReplace)?.id || imageUrlToReplace]
            : selectedImages.map((img) => img.id)
        }
        multiSelect={!imageUrlToReplace}
        onConfirm={(selectedIds) => {
          const selectedUrls = selectedIds.map((id) => imagesList.find((img) => img.id === id)?.url).filter(Boolean) as string[];

          if (imageUrlToReplace && selectedUrls.length > 0) {
            handleChangeImage(imageUrlToReplace, selectedUrls[0]);
            setImageUrlToReplace(null);
            setIsModalOpen(false);
          } else {
            onChange(selectedUrls);
            setIsModalOpen(false);
          }
        }}
        onCancel={() => {
          setIsModalOpen(false);
          setImageUrlToReplace(null);
        }}
      />

      {cropImageUrl && (
        <CropImageModal
          isOpen={isCropOpen}
          imageSrc={cropImageUrl}
          initialMimeType={cropImageUrl.endsWith('.png') ? 'image/png' : 'image/jpeg'}
          onClose={() => setIsCropOpen(false)}
          onSave={handleCropSave}
        />
      )}
    </>
  );
}
