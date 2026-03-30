'use client';

import { ImageManagementService } from '@/lib/api/services/ImageManagementService';

export type EditorManagedImage = {
  id: string;
  url: string;
  publicId?: string;
  description?: string;
  tags?: string[];
  createdAt?: string;
  size?: number;
};

export function mapEditorImages(list: any[]): EditorManagedImage[] {
  return (list || []).map((i: any) => ({
    id: i.id || i._id || i.publicId,
    url: i.url || i.secureUrl || i.imageUrl,
    publicId: i.publicId,
    description: i.description,
    tags: i.tags,
    createdAt: i.createdAt,
    size: i.size || 0,
  }));
}

export async function fetchEditorImagesByCard(options: {
  cardId?: string;
  folder?: string;
  page?: number;
  limit?: number;
}) {
  const { cardId, folder = 'cards', page = 1, limit = 100 } = options;

  const res: any = cardId
    ? await ImageManagementService.imageManagementControllerFindByCardId({ cardId })
    : await ImageManagementService.imageManagementControllerFindAll({ folder, page, limit });

  const list: any[] = res?.data?.items || res?.items || res?.data || res || [];
  return mapEditorImages(list);
}
