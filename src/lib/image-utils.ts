import { axiosInstance } from '@/api/axios';

// ── Session-level hash registry ───────────────────────────────────────────────
// Persists across modal opens within the same browser session.
// Prevents re-uploading images that were already uploaded this session.
const _sessionHashes = new Set<string>();

export function registerUploadedHash(hash: string): void {
  _sessionHashes.add(hash);
}

export function isHashInSession(hash: string): boolean {
  return _sessionHashes.has(hash);
}

// ── SHA-256 hash via Web Crypto API ──────────────────────────────────────────
export async function computeFileHash(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

// ── Image optimization (resize + compress via Canvas API) ────────────────────
export interface OptimizeOptions {
  maxWidth?: number;
  maxHeight?: number;
  /** JPEG quality 0–1 (default 0.82) */
  quality?: number;
}

export interface OptimizeResult {
  file: File;
  originalSize: number;
  optimizedSize: number;
  width: number;
  height: number;
}

export async function optimizeImage(
  file: File,
  options: OptimizeOptions = {}
): Promise<OptimizeResult> {
  const { maxWidth = 2048, maxHeight = 2048, quality = 0.82 } = options;

  // GIF and SVG: Canvas cannot handle them properly — skip optimization
  if (file.type === 'image/gif' || file.type === 'image/svg+xml') {
    return { file, originalSize: file.size, optimizedSize: file.size, width: 0, height: 0 };
  }

  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);

      // Compute target dimensions, never upscale
      const { naturalWidth: w, naturalHeight: h } = img;
      const ratio = Math.min(1, maxWidth / w, maxHeight / h);
      const width = Math.round(w * ratio);
      const height = Math.round(h * ratio);

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return reject(new Error('Canvas 2D not available'));

      ctx.drawImage(img, 0, 0, width, height);

      // PNG stays PNG (lossless); everything else → JPEG
      const fmt: string = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      const ext = fmt === 'image/png' ? 'png' : 'jpg';
      const newName = file.name.replace(/\.[^.]+$/, `.${ext}`);

      canvas.toBlob(
        (blob) => {
          if (!blob) return reject(new Error('Optimization failed'));

          const newFile = new File([blob], newName, { type: fmt });

          // If canvas output is larger than original (possible with PNG or tiny JPEGs), keep original
          if (newFile.size >= file.size && ratio === 1) {
            return resolve({
              file,
              originalSize: file.size,
              optimizedSize: file.size,
              width,
              height,
            });
          }

          resolve({
            file: newFile,
            originalSize: file.size,
            optimizedSize: newFile.size,
            width,
            height,
          });
        },
        fmt,
        fmt === 'image/jpeg' ? quality : undefined
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Cannot load image'));
    };

    img.src = objectUrl;
  });
}

// ── Format helpers ────────────────────────────────────────────────────────────
export function formatFileSize(bytes: number): string {
  if (bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1_048_576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1_048_576).toFixed(2)} MB`;
}

/** Returns reduction percentage, e.g. 35 means "35% smaller" */
export function savingsPercent(original: number, optimized: number): number {
  if (!original) return 0;
  return Math.round(((original - optimized) / original) * 100);
}

// ── Upload single image with XHR progress ─────────────────────────────────────
export async function uploadImageWithProgress(
  file: File,
  opts: { folder?: string; tags?: string; description?: string; cardId?: string },
  onProgress: (percent: number) => void
): Promise<void> {
  const fd = new FormData();
  fd.append('file', file);
  if (opts.folder) fd.append('folder', opts.folder);
  if (opts.tags) fd.append('tags', opts.tags);
  if (opts.description) fd.append('description', opts.description);
  if (opts.cardId) fd.append('cardId', opts.cardId);

  await axiosInstance.post('/api/v1/images/upload', fd, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (e: any) => {
      const pct = e.total ? Math.round((e.loaded / e.total) * 100) : 0;
      onProgress(pct);
    },
  });
}
