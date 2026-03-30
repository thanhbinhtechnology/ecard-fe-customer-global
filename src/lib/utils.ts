import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { darken, lighten, rgba, parseToRgba } from 'color2k';
import type { Theme } from '@/types/theme';

/**
 * Utility function to merge Tailwind CSS classes
 * Combines clsx for conditional classes and tailwind-merge to handle conflicts
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format number with commas
 */
export function formatNumber(num: number): string {
  return num.toLocaleString();
}

/**
 * Get initials from name
 */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase();
}

/**
 * Load an image from URL and return HTMLImageElement
 */
export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Crop an image using canvas and return Blob
 */
export async function getCroppedBlob(
  imageSrc: string,
  pixelCrop: { x: number; y: number; width: number; height: number },
  rotation = 0,
  mimeType: string = 'image/jpeg'
): Promise<Blob> {
  const image = await loadImage(imageSrc);

  const getRadianAngle = (deg: number) => (deg * Math.PI) / 180;
  const rotateSize = (width: number, height: number, rotation: number) => {
    const rotRad = getRadianAngle(rotation);
    return {
      width:
        Math.abs(Math.cos(rotRad) * width) + Math.abs(Math.sin(rotRad) * height),
      height:
        Math.abs(Math.sin(rotRad) * width) + Math.abs(Math.cos(rotRad) * height),
    };
  };

  // Canvas to draw the rotated image
  const rotBox = rotateSize(image.width, image.height, rotation);
  const rotatedCanvas = document.createElement('canvas');
  rotatedCanvas.width = Math.floor(rotBox.width);
  rotatedCanvas.height = Math.floor(rotBox.height);
  const rctx = rotatedCanvas.getContext('2d');
  if (!rctx) throw new Error('Canvas context not available');

  // Move to center of canvas, rotate, then draw image centered
  rctx.translate(rotatedCanvas.width / 2, rotatedCanvas.height / 2);
  rctx.rotate(getRadianAngle(rotation));
  rctx.drawImage(image, -image.width / 2, -image.height / 2);

  // Extract the cropped area pixels from the rotated canvas
  const data = rctx.getImageData(
    Math.round(pixelCrop.x),
    Math.round(pixelCrop.y),
    Math.round(pixelCrop.width),
    Math.round(pixelCrop.height)
  );

  // Draw the extracted data to the output canvas
  const outCanvas = document.createElement('canvas');
  outCanvas.width = Math.round(pixelCrop.width);
  outCanvas.height = Math.round(pixelCrop.height);
  const outCtx = outCanvas.getContext('2d');
  if (!outCtx) throw new Error('Canvas context not available');
  outCtx.putImageData(data, 0, 0);

  return new Promise<Blob>((resolve, reject) => {
    outCanvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to create blob'));
    }, mimeType);
  });
}


/**
 * Tạo theme hoàn chỉnh từ 1 màu chủ đạo
 */
export function generateThemeFromPrimaryColor(primaryColor: string): Theme {
  const primaryLight = lighten(primaryColor, 0.1);
  const primaryDark = darken(primaryColor, 0.1);

  const [pr, pg, pb] = parseToRgba(primaryColor);

  return {
    colors: {
      brand: {
        primary: primaryColor,
        secondary: primaryLight,
        accent: primaryDark,
        s10: rgba(pr, pg, pb, 0.1),
        s20: rgba(pr, pg, pb, 0.2),
        s30: rgba(pr, pg, pb, 0.3),
        s40: rgba(pr, pg, pb, 0.4),
        s50: rgba(pr, pg, pb, 0.5),
        s60: rgba(pr, pg, pb, 0.6),
        s70: rgba(pr, pg, pb, 0.7),
        s80: rgba(pr, pg, pb, 0.8),
        s90: rgba(pr, pg, pb, 0.9),
      },
    },
  };
}

/**
 * Danh sách các dải màu để user chọn
 */
export const COLOR_PALETTES = [
  {
    name: 'Đỏ',
    colors: ['#FFB3BA', '#FF8A8F', '#FF6B7A', '#83040d'],
    primaryColor: '#83040d',
  },
  {
    name: 'Cam',
    colors: ['#FFCBA4', '#FFB88C', '#FFA500', '#FF8C42'],
    primaryColor: '#FF8C42',
  },
  {
    name: 'Vàng',
    colors: ['#FFFACD', '#FFEB99', '#FFD966', '#FFCC00'],
    primaryColor: '#FFCC00',
  },
  {
    name: 'Xanh lá',
    colors: ['#BAFFC9', '#8FE5B5', '#6FD98D', '#50C878'],
    primaryColor: '#50C878',
  },
  {
    name: 'Xanh ngọc',
    colors: ['#A0E4FF', '#7DDCFF', '#5EBFFF', '#00B4D8'],
    primaryColor: '#00B4D8',
  },
  {
    name: 'Xanh dương',
    colors: ['#87CEEB', '#6DB3DC', '#5599CD', '#4080BE'],
    primaryColor: '#4080BE',
  },
  {
    name: 'Tím',
    colors: ['#E4B5F7', '#D8A5F0', '#CC88FF', '#BB66FF'],
    primaryColor: '#BB66FF',
  },
  {
    name: 'Hồng',
    colors: ['#FFB3E6', '#FF99DD', '#FF88D1', '#FF77CC'],
    primaryColor: '#FF77CC',
  },
  {
    name: 'Nâu',
    colors: ['#F5DEB3', '#EDD5B1', '#E8C8A0', '#D4A574'],
    primaryColor: '#D4A574',
  },
  {
    name: 'Xám',
    colors: ['#F5F5F5', '#E8E8E8', '#D3D3D3', '#BEBEBE'],
    primaryColor: '#8A8A8A',
  },
];