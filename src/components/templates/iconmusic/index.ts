import { ETemplateId } from '@/enums/template.enum';

export interface MusicIconOption {
  id: ETemplateId;
  name: string;
  url: string;
}

export const MUSIC_ICON_OPTIONS: MusicIconOption[] = [
  {
    id: ETemplateId.MUSIC_ICON_001,
    name: 'Nốt nhạc 1',
    url: '/assets/icons/music-icon-07.png',
  },
  {
    id: ETemplateId.MUSIC_ICON_002,
    name: 'Nốt nhạc 2',
    url: '/assets/icons/music-icon-08.png',
  },
  {
    id: ETemplateId.MUSIC_ICON_003,
    name: 'Nốt nhạc 3',
    url: '/assets/icons/music-icon-09.png',
  },
  {
    id: ETemplateId.MUSIC_ICON_004,
    name: 'Nốt nhạc 4',
    url: '/assets/icons/music-icon-10.png',
  },
  {
    id: ETemplateId.MUSIC_ICON_005,
    name: 'Nốt nhạc 5',
    url: '/assets/icons/music-icon-11.png',
  },
  {
    id: ETemplateId.MUSIC_ICON_006,
    name: 'Nốt nhạc 6',
    url: '/assets/icons/music-icon-12.png',
  },
];

export const DEFAULT_MUSIC_ICON_URL = MUSIC_ICON_OPTIONS[0].url;

export const DEFAULT_MUSIC_ICON_TEMPLATE_ID = MUSIC_ICON_OPTIONS[0].id;

export function resolveMusicIconUrl(templateId?: ETemplateId | string | null): string {
  if (!templateId) return DEFAULT_MUSIC_ICON_URL;
  const found = MUSIC_ICON_OPTIONS.find((item) => item.id === templateId);
  return found?.url ?? DEFAULT_MUSIC_ICON_URL;
}

export function resolveMusicIconTemplateId(iconUrl?: string | null): ETemplateId {
  if (!iconUrl) return DEFAULT_MUSIC_ICON_TEMPLATE_ID;
  const found = MUSIC_ICON_OPTIONS.find((item) => item.url === iconUrl);
  return found?.id ?? DEFAULT_MUSIC_ICON_TEMPLATE_ID;
}
