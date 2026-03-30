'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { v4 as uuidv4 } from 'uuid';
import { message } from 'antd';
import CropImageModal from './CropImageModal';
import { useEditorCardId } from '../useEditorCardId';
import {
  computeFileHash,
  formatFileSize,
  isHashInSession,
  optimizeImage,
  registerUploadedHash,
  savingsPercent,
  uploadImageWithProgress,
} from '@/lib/image-utils';

// ── Types ────────────────────────────────────────────────────────────────────
type ItemStatus =
  | 'pending'     // just dropped, queued for processing
  | 'processing'  // computing hash + optimizing
  | 'duplicate'   // hash already exists in session or current batch
  | 'ready'       // processed, waiting to upload
  | 'uploading'   // uploading via XHR with progress
  | 'done'        // uploaded successfully
  | 'error';      // processing or upload failed

interface LocalImageItem {
  uid: string;
  originalFile: File;
  file: File;           // may be replaced by optimized version
  preview: string;      // object URL from originalFile for display
  hash: string | null;
  status: ItemStatus;
  originalSize: number;
  optimizedSize: number | null;
  width: number | null;
  height: number | null;
  progress: number;     // 0–100 during upload
  errorMsg: string | null;
}

interface UploadImagesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploaded: () => void;
  tags?: string[];
  folder?: string;
}

const MAX_FILES = 20;

const STATUS_CONFIG: Record<ItemStatus, { label: string; badge: string; border: string }> = {
  pending:    { label: 'Chờ xử lý',  badge: 'bg-gray-100 text-gray-500',         border: 'border-gray-200' },
  processing: { label: 'Đang tối ưu', badge: 'bg-blue-50 text-blue-600',          border: 'border-blue-200' },
  duplicate:  { label: 'Trùng lặp',   badge: 'bg-amber-50 text-amber-700',        border: 'border-amber-300' },
  ready:      { label: 'Sẵn sàng',    badge: 'bg-green-50 text-green-700',        border: 'border-green-300' },
  uploading:  { label: 'Đang tải lên',   badge: 'bg-blue-100 text-blue-700',         border: 'border-blue-400' },
  done:       { label: 'Hoàn thành',  badge: 'bg-emerald-100 text-emerald-800',   border: 'border-emerald-400' },
  error:      { label: 'Lỗi',         badge: 'bg-red-50 text-red-600',            border: 'border-red-300' },
};

// ── Main component ────────────────────────────────────────────────────────────
export default function UploadImagesModal({
  isOpen,
  onClose,
  onUploaded,
  tags = ['cards'],
  folder = 'cards',
}: UploadImagesModalProps) {
  const [items, setItems] = useState<LocalImageItem[]>([]);
  const [cropItem, setCropItem] = useState<LocalImageItem | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const cardId = useEditorCardId();

  // Tracks hashes claimed in this batch — prevents duplicates within the same drop
  const batchHashRef = useRef(new Set<string>());
  const tagStr = tags.join(',');

  // ── Reset state when modal closes ──────────────────────────────────────────
  const resetState = useCallback(() => {
    setItems((prev) => {
      prev.forEach((i) => URL.revokeObjectURL(i.preview));
      return [];
    });
    batchHashRef.current = new Set();
    setCropItem(null);
  }, []);

  useEffect(() => {
    if (!isOpen) resetState();
  }, [isOpen, resetState]);

  // ── Processing pipeline (hash → dedup → optimize) ──────────────────────────
  // Stable: uses only setItems functional form + refs — no state in deps
  const processItem = useCallback(async (uid: string, file: File) => {
    const patch = (p: Partial<LocalImageItem>) =>
      setItems((prev) => prev.map((i) => (i.uid === uid ? { ...i, ...p } : i)));

    patch({ status: 'processing' });

    try {
      // 1. Compute SHA-256 hash
      const hash = await computeFileHash(file);

      // 2. Dedup check — synchronous after await, so atomic in JS single-thread:
      //    batchHashRef guards within current batch; _sessionHashes guards across modal opens
      if (batchHashRef.current.has(hash) || isHashInSession(hash)) {
        patch({ hash, status: 'duplicate' });
        message.warning({
          content: `Ảnh "${file.name}" đã tồn tại — bỏ qua để tránh trùng lặp`,
          key: `dup-${hash.slice(0, 8)}`,  // prevent duplicate toasts for same file
          duration: 4,
        });
        return;
      }
      batchHashRef.current.add(hash);

      // 3. Resize + compress via Canvas API
      const result = await optimizeImage(file);

      patch({
        hash,
        file: result.file,
        originalSize: result.originalSize,
        optimizedSize: result.optimizedSize,
        width: result.width || null,
        height: result.height || null,
        status: 'ready',
      });
    } catch {
      patch({ status: 'error', errorMsg: 'Không thể xử lý ảnh' });
    }
  }, []);

  // ── Drop handler ────────────────────────────────────────────────────────────
  const onDrop = useCallback(
    (accepted: File[]) => {
      const newItems: LocalImageItem[] = [];

      setItems((prev) => {
        const remaining = Math.max(0, MAX_FILES - prev.length);
        const toAdd = accepted.slice(0, remaining);

        const created: LocalImageItem[] = toAdd.map((f) => ({
          uid: uuidv4(),
          originalFile: f,
          file: f,
          preview: URL.createObjectURL(f),
          hash: null,
          status: 'pending' as ItemStatus,
          originalSize: f.size,
          optimizedSize: null,
          width: null,
          height: null,
          progress: 0,
          errorMsg: null,
        }));

        newItems.push(...created);
        return [...prev, ...created];
      });

      // Schedule processing after React flushes the state update
      setTimeout(() => {
        newItems.forEach((item) => processItem(item.uid, item.originalFile));
      }, 0);
    },
    [processItem]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [] },
    multiple: true,
    disabled: isUploading,
    onDrop,
  });

  // ── Remove item ─────────────────────────────────────────────────────────────
  const removeItem = useCallback((uid: string) => {
    setItems((prev) => {
      const target = prev.find((i) => i.uid === uid);
      if (target) {
        URL.revokeObjectURL(target.preview);
        if (target.hash) batchHashRef.current.delete(target.hash);
      }
      return prev.filter((i) => i.uid !== uid);
    });
  }, []);

  // ── Force-upload even if duplicate ─────────────────────────────────────────
  const forceReady = useCallback((uid: string) => {
    setItems((prev) => prev.map((i) => (i.uid === uid ? { ...i, status: 'ready' } : i)));
  }, []);

  // ── Crop save ───────────────────────────────────────────────────────────────
  const handleCropSave = useCallback(
    async (blob: Blob, mimeType: string) => {
      if (!cropItem) return;
      const { uid, originalFile, hash: oldHash, preview: oldPreview } = cropItem;

      // Free the hash slot so the cropped version can claim a fresh check
      if (oldHash) batchHashRef.current.delete(oldHash);
      URL.revokeObjectURL(oldPreview);

      const croppedFile = new File([blob], originalFile.name, { type: mimeType });
      const preview = URL.createObjectURL(croppedFile);

      setCropItem(null);

      setItems((prev) =>
        prev.map((i) =>
          i.uid === uid
            ? {
                ...i,
                originalFile: croppedFile,
                file: croppedFile,
                preview,
                hash: null,
                status: 'pending',
                optimizedSize: null,
                width: null,
                height: null,
                errorMsg: null,
              }
            : i
        )
      );

      processItem(uid, croppedFile);
    },
    [cropItem, processItem]
  );

  // ── Sequential upload with per-file XHR progress ───────────────────────────
  const handleUpload = async () => {
    const readyItems = items.filter((i) => i.status === 'ready');
    if (!readyItems.length) return;

    setIsUploading(true);

    for (const item of readyItems) {
      setItems((prev) =>
        prev.map((i) => (i.uid === item.uid ? { ...i, status: 'uploading', progress: 0 } : i))
      );

      try {
        await uploadImageWithProgress(
          item.file,
          { folder, tags: tagStr, cardId },
          (pct) =>
            setItems((prev) =>
              prev.map((i) => (i.uid === item.uid ? { ...i, progress: pct } : i))
            )
        );

        if (item.hash) registerUploadedHash(item.hash);
        setItems((prev) =>
          prev.map((i) =>
            i.uid === item.uid ? { ...i, status: 'done', progress: 100 } : i
          )
        );
      } catch {
        setItems((prev) =>
          prev.map((i) =>
            i.uid === item.uid
              ? { ...i, status: 'error', errorMsg: 'Upload thất bại. Thử lại.' }
              : i
          )
        );
      }
    }

    setIsUploading(false);
    onUploaded();
  };

  // ── Close ───────────────────────────────────────────────────────────────────
  const handleClose = useCallback(() => {
    if (isUploading) return;
    onClose();
  }, [isUploading, onClose]);

  // ── Derived stats ───────────────────────────────────────────────────────────
  const readyCount      = items.filter((i) => i.status === 'ready').length;
  const doneCount       = items.filter((i) => i.status === 'done').length;
  const dupCount        = items.filter((i) => i.status === 'duplicate').length;
  const errorCount      = items.filter((i) => i.status === 'error').length;
  const processingCount = items.filter((i) => i.status === 'pending' || i.status === 'processing').length;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative bg-white w-[94vw] max-w-[960px] h-[88vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b bg-white shrink-0">
          <div>
            <h3 className="text-base font-bold text-gray-900">Tải ảnh lên</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Tối đa {MAX_FILES} ảnh · Tự động kiểm tra trùng & nén ảnh
            </p>
          </div>
          <button
            onClick={handleClose}
            disabled={isUploading}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-40"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-auto p-5 space-y-4">
          {/* Drop zone */}
          {items.length < MAX_FILES && (
            <div
              {...getRootProps()}
              className={[
                'border-2 border-dashed rounded-xl py-10 text-center cursor-pointer transition-all select-none',
                isDragActive
                  ? 'border-blue-500 bg-blue-50 scale-[1.01] shadow-md'
                  : 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50/50',
                isUploading ? 'pointer-events-none opacity-40' : '',
              ].join(' ')}
            >
              <input {...getInputProps()} />
              <span className="material-symbols-outlined text-5xl text-gray-300 block mb-3">
                cloud_upload
              </span>
              <p className="text-sm font-semibold text-gray-600">
                {isDragActive ? 'Thả ảnh vào đây' : 'Kéo thả ảnh hoặc bấm để chọn'}
              </p>
              <p className="text-xs text-gray-400 mt-1.5">
                PNG, JPG, WEBP · Còn {MAX_FILES - items.length}/{MAX_FILES} slot
              </p>
            </div>
          )}

          {/* File grid */}
          {items.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {items.map((item) => (
                <ImageItemCard
                  key={item.uid}
                  item={item}
                  onCrop={() => setCropItem(item)}
                  onRemove={() => removeItem(item.uid)}
                  onForceReady={() => forceReady(item.uid)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-gray-50 shrink-0 flex items-center justify-between gap-4">
          {/* Status summary */}
          <div className="flex items-center gap-3 text-xs flex-wrap text-gray-500">
            {processingCount > 0 && (
              <span className="flex items-center gap-1 text-blue-600 font-medium">
                <span className="material-symbols-outlined text-sm animate-spin">sync</span>
                Đang xử lý {processingCount}
              </span>
            )}
            {readyCount  > 0 && <span className="text-green-600 font-semibold">✓ {readyCount} sẵn sàng</span>}
            {doneCount   > 0 && <span className="text-emerald-700 font-bold">☑ {doneCount} đã upload</span>}
            {dupCount    > 0 && <span className="text-amber-600">⚠ {dupCount} trùng lặp</span>}
            {errorCount  > 0 && <span className="text-red-600">✕ {errorCount} lỗi</span>}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleClose}
              disabled={isUploading}
              className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm font-medium hover:bg-gray-50 transition-colors disabled:opacity-40"
            >
              Đóng
            </button>
            <button
              onClick={handleUpload}
              disabled={readyCount === 0 || isUploading}
              className="px-5 py-2 rounded-lg bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 disabled:opacity-40 transition-all flex items-center gap-2 shadow-sm"
            >
              {isUploading ? (
                <>
                  <span className="material-symbols-outlined text-sm animate-spin">sync</span>
                  Đang upload...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-sm">upload</span>
                  Upload {readyCount > 0 ? `${readyCount} ảnh` : ''}
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Crop Modal */}
      {cropItem && (
        <CropImageModal
          isOpen
          imageSrc={cropItem.preview}
          initialMimeType={cropItem.originalFile.type}
          onClose={() => setCropItem(null)}
          onSave={handleCropSave}
        />
      )}
    </div>
  );
}

// ── ImageItemCard ─────────────────────────────────────────────────────────────
function ImageItemCard({
  item,
  onCrop,
  onRemove,
  onForceReady,
}: {
  item: LocalImageItem;
  onCrop: () => void;
  onRemove: () => void;
  onForceReady: () => void;
}) {
  const cfg = STATUS_CONFIG[item.status];
  const isCompressed =
    item.optimizedSize != null && item.optimizedSize < item.originalSize;
  const savings = isCompressed
    ? savingsPercent(item.originalSize, item.optimizedSize!)
    : 0;

  return (
    <div className={`relative rounded-xl border-2 overflow-hidden bg-white transition-all ${cfg.border}`}>
      {/* Thumbnail */}
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.preview} alt="" className="w-full h-full object-cover" />

        {/* Processing spinner */}
        {(item.status === 'pending' || item.status === 'processing') && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-3xl animate-spin">sync</span>
          </div>
        )}

        {/* Upload progress overlay */}
        {item.status === 'uploading' && (
          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center gap-2 px-4">
            <span className="text-white text-xl font-bold">{item.progress}%</span>
            <div className="w-full h-1.5 bg-white/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-200"
                style={{ width: `${item.progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Done checkmark */}
        {item.status === 'done' && (
          <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg">
              <span className="material-symbols-outlined text-white text-xl">check</span>
            </div>
          </div>
        )}

        {/* Duplicate badge */}
        {item.status === 'duplicate' && (
          <div className="absolute inset-0 bg-amber-400/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-amber-600 text-4xl">content_copy</span>
          </div>
        )}

        {/* Error badge */}
        {item.status === 'error' && (
          <div className="absolute inset-0 bg-red-500/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-red-600 text-4xl">error</span>
          </div>
        )}

        {/* Remove button */}
        {item.status !== 'uploading' && item.status !== 'done' && (
          <button
            onClick={onRemove}
            className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
          >
            <span className="material-symbols-outlined" style={{ fontSize: 14 }}>close</span>
          </button>
        )}
      </div>

      {/* Info */}
      <div className="p-2 space-y-1.5">
        {/* Status badge */}
        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full inline-block ${cfg.badge}`}>
          {cfg.label}
        </span>

        {/* File size with savings */}
        <div className="text-[10px] text-gray-500 leading-snug">
          {isCompressed ? (
            <>
              <span className="line-through text-gray-400">{formatFileSize(item.originalSize)}</span>
              <span className="mx-0.5 text-gray-300">→</span>
              <span className="text-green-600 font-semibold">{formatFileSize(item.optimizedSize!)}</span>
              {savings > 0 && <span className="ml-1 font-bold text-green-600">-{savings}%</span>}
            </>
          ) : (
            <span>{formatFileSize(item.originalSize)}</span>
          )}
        </div>

        {/* Dimensions */}
        {item.width != null && item.height != null && item.width > 0 && (
          <div className="text-[10px] text-gray-400">{item.width}×{item.height}px</div>
        )}

        {/* Error message */}
        {item.errorMsg && (
          <div className="text-[10px] text-red-600 leading-snug">{item.errorMsg}</div>
        )}

        {/* Crop action */}
        {(item.status === 'ready' || item.status === 'error') && (
          <button
            onClick={onCrop}
            className="w-full text-[10px] px-2 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700 font-medium"
          >
            Cắt ảnh
          </button>
        )}

        {/* Duplicate actions */}
        {item.status === 'duplicate' && (
          <div className="space-y-1">
            <p className="text-[9px] text-amber-700">Ảnh đã tồn tại trong hệ thống</p>
            <button
              onClick={onForceReady}
              className="w-full text-[10px] px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 font-medium transition-colors border border-amber-200"
            >
              Upload dù trùng
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
