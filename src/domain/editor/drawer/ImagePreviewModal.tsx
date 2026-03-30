'use client';

import { Image } from 'antd';

interface ImagePreviewModalProps {
  isOpen: boolean;
  imageUrl: string | null;
  onClose: () => void;
}

export default function ImagePreviewModal({
  isOpen,
  imageUrl,
  onClose,
}: ImagePreviewModalProps) {
  return (
    // eslint-disable-next-line jsx-a11y/alt-text
    <Image
      style={{ display: 'none' }}
      src={imageUrl ?? ''}
      preview={{
        visible: isOpen,
        onVisibleChange: (visible) => {
          if (!visible) onClose();
        },
      }}
    />
  );
}
