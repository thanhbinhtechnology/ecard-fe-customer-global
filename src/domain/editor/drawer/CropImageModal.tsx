'use client';

import Cropper, { Area } from 'react-easy-crop';
import 'react-easy-crop/react-easy-crop.css';
import { useCallback, useEffect, useState } from 'react';

interface CropImageModalProps {
  isOpen: boolean;
  imageSrc: string;
  onClose: () => void;
  onSave: (blob: Blob, mimeType: string) => void | Promise<void>;
  initialMimeType?: string;
}

type AspectOption = {
  label: string;
  icon: string;
  value: number;
};

const ASPECT_OPTIONS: AspectOption[] = [
  { label: 'Tự do', icon: 'crop_free', value: 0 },
  { label: '1:1', icon: 'crop_square', value: 1 },
  { label: '3:4', icon: 'crop_portrait', value: 3 / 4 },
  { label: '4:3', icon: 'crop_landscape', value: 4 / 3 },
  { label: '9:16', icon: 'crop_portrait', value: 9 / 16 },
  { label: '16:9', icon: 'crop_landscape', value: 16 / 9 },
];

const createImage = (url: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Không tải được ảnh'));
    img.src = url;
  });

export default function CropImageModal({ isOpen, imageSrc, onClose, onSave, initialMimeType }: CropImageModalProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [aspect, setAspect] = useState<number>(3 / 4);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [mimeType, setMimeType] = useState('image/jpeg');

  useEffect(() => {
    if (!isOpen) return;
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setRotation(0);
    setAspect(3 / 4);
    setMimeType(initialMimeType || 'image/jpeg');
  }, [initialMimeType, isOpen, imageSrc]);

  const onCropComplete = useCallback((_area: Area, areaPixels: Area) => {
    setCroppedAreaPixels(areaPixels);
  }, []);

  const getCroppedBlob = useCallback(async () => {
    if (!croppedAreaPixels) throw new Error('Chưa xác định vùng cắt');
    const image = await createImage(imageSrc);

    const canvas = document.createElement('canvas');
    canvas.width = croppedAreaPixels.width;
    canvas.height = croppedAreaPixels.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas context not available');

    // Handle rotation
    if (rotation !== 0) {
      const rotRad = (rotation * Math.PI) / 180;
      const sin = Math.abs(Math.sin(rotRad));
      const cos = Math.abs(Math.cos(rotRad));
      const rotW = image.width * cos + image.height * sin;
      const rotH = image.width * sin + image.height * cos;

      const rotCanvas = document.createElement('canvas');
      rotCanvas.width = rotW;
      rotCanvas.height = rotH;
      const rctx = rotCanvas.getContext('2d')!;
      rctx.translate(rotW / 2, rotH / 2);
      rctx.rotate(rotRad);
      rctx.drawImage(image, -image.width / 2, -image.height / 2);

      ctx.drawImage(
        rotCanvas,
        croppedAreaPixels.x, croppedAreaPixels.y,
        croppedAreaPixels.width, croppedAreaPixels.height,
        0, 0,
        croppedAreaPixels.width, croppedAreaPixels.height
      );
    } else {
      ctx.drawImage(
        image,
        croppedAreaPixels.x, croppedAreaPixels.y,
        croppedAreaPixels.width, croppedAreaPixels.height,
        0, 0,
        croppedAreaPixels.width, croppedAreaPixels.height
      );
    }

    return new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (!blob) { reject(new Error('Tạo file cắt thất bại')); return; }
        resolve(blob);
      }, mimeType, 0.92);
    });
  }, [croppedAreaPixels, imageSrc, mimeType, rotation]);

  const handleSave = useCallback(async () => {
    setIsSaving(true);
    try {
      const blob = await getCroppedBlob();
      await Promise.resolve(onSave(blob, blob.type || mimeType));
      onClose();
    } catch (e) {
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  }, [getCroppedBlob, mimeType, onClose, onSave]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={isSaving ? undefined : onClose} />
      <div className="relative bg-white w-[95vw] h-[90vh] rounded-xl shadow-xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b gap-4">
          <div>
            <h3 className="text-lg font-semibold">Cắt ảnh</h3>
            <p className="text-xs text-gray-500">Chọn vùng ảnh và tỉ lệ mong muốn</p>
          </div>
          <button
            className="px-3 py-1 text-sm rounded bg-gray-100 disabled:opacity-50"
            onClick={onClose}
            disabled={isSaving}
          >
            Đóng
          </button>
        </div>

        {/* Cropper area */}
        <div className="flex-1 relative bg-gray-900">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            rotation={rotation}
            aspect={aspect || undefined}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onRotationChange={setRotation}
            onCropComplete={onCropComplete}
            showGrid
            objectFit="contain"
            style={{
              containerStyle: { background: '#111827' },
              cropAreaStyle: {
                border: '2px solid rgba(255,255,255,0.8)',
                boxShadow: '0 0 0 9999px rgba(0,0,0,0.5)',
              },
            }}
          />
        </div>

        {/* Controls */}
        <div className="px-5 py-4 border-t border-gray-100 bg-white space-y-3">
          {/* Aspect ratio pills */}
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider w-14 shrink-0">Tỉ lệ</span>
            <div className="flex gap-1.5 flex-wrap">
              {ASPECT_OPTIONS.map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => setAspect(opt.value)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    aspect === opt.value
                      ? 'bg-blue-500 text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">{opt.icon}</span>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Zoom & Rotation sliders */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 flex-1">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider w-14 shrink-0">Zoom</span>
              <span className="material-symbols-outlined text-gray-400 text-sm">zoom_out</span>
              <input
                type="range"
                min={1}
                max={3}
                step={0.05}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="flex-1 accent-blue-500 h-1.5"
              />
              <span className="material-symbols-outlined text-gray-400 text-sm">zoom_in</span>
              <span className="text-xs text-gray-400 font-mono w-10 text-right">{zoom.toFixed(1)}x</span>
            </div>

            <div className="flex items-center gap-3 flex-1">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider w-14 shrink-0">Xoay</span>
              <span className="material-symbols-outlined text-gray-400 text-sm">rotate_left</span>
              <input
                type="range"
                min={0}
                max={360}
                step={1}
                value={rotation}
                onChange={(e) => setRotation(Number(e.target.value))}
                className="flex-1 accent-blue-500 h-1.5"
              />
              <span className="material-symbols-outlined text-gray-400 text-sm">rotate_right</span>
              <span className="text-xs text-gray-400 font-mono w-10 text-right">{rotation}°</span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              className="px-4 py-2 rounded bg-gray-100 disabled:opacity-50"
              onClick={onClose}
              disabled={isSaving}
            >
              Hủy
            </button>
            <button
              onClick={() => { setZoom(1); setRotation(0); setCrop({ x: 0, y: 0 }); }}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
            >
              <span className="material-symbols-outlined text-sm">restart_alt</span>
              Đặt lại
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 transition-all"
              >
                Hủy
              </button>
              <button
                disabled={isSaving || !croppedAreaPixels}
                onClick={handleSave}
                className="px-5 py-2 rounded-xl text-sm font-bold text-white bg-blue-500 hover:bg-blue-600 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
              >
                {isSaving ? (
                  <>
                    <span className="material-symbols-outlined text-sm animate-spin">progress_activity</span>
                    Đang cắt...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-sm">check</span>
                    Xác nhận
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
