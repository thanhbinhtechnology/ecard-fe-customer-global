/**
 * Editor Service
 * Connects editor state with Template/Customer Card APIs
 */
import { CardTemplatesService } from '@/lib/api/services/CardTemplatesService';
import { CustomerCardsService } from '@/lib/api/services/CustomerCardsService';
import type { CreateCardTemplateDto } from '@/lib/api/models/CreateCardTemplateDto';
import type { UpdateCardTemplateDto } from '@/lib/api/models/UpdateCardTemplateDto';
import type { CreateCustomerCardDto } from '@/lib/api/models/CreateCustomerCardDto';
import { CreateCustomerCardDto as CreateCustomerCardDtoEnum } from '@/lib/api/models/CreateCustomerCardDto';
import type { TemplateStatus } from '@/stores/editorSlice';

export interface EditorTemplatePayload {
  id?: string;
  name: string;
  description?: string;
  category?: string | null;
  visibility?: 'public' | 'business_private' | null;
  status?: TemplateStatus | null;
  thumbnailUrl?: string;
  dataJson: Record<string, any>;
  version?: number | null;
}

export interface EditorTemplateDetail extends EditorTemplatePayload {
  id: string;
  /** Customer card URL slug (API); undefined for templates */
  slug?: string;
}

export interface PersistResult {
  id: string;
  status: TemplateStatus;
  version: number | null;
}

const normalizeTemplateResponse = (raw: any): EditorTemplateDetail => {
  const data = raw?.data ?? raw ?? {};
  const dataJson = data?.dataJson ?? data?.data_json ?? {};

  return {
    id: data.id ?? '',
    name: data.name ?? 'Untitled template',
    description: data.description ?? '',
    category: data.category ?? null,
    visibility: data.visibility ?? null,
    status: data.status ?? null,
    thumbnailUrl: data.thumbnailUrl ?? data.thumbnail_url ?? undefined,
    dataJson: typeof dataJson === 'string' ? safeParseJson(dataJson) : dataJson,
    version: data.version ?? null,
  };
};

const safeParseJson = (value: string): Record<string, any> => {
  try {
    return JSON.parse(value);
  } catch (error) {
    console.warn('Failed to parse dataJson, returning empty object', error);
    return {};
  }
};

const mapPayloadToRequest = (payload: EditorTemplatePayload) => ({
  name: payload.name,
  description: payload.description,
  category: payload.category ?? undefined,
  visibility: payload.visibility ?? undefined,
  thumbnailUrl: payload.thumbnailUrl ?? undefined,
  status: payload.status ?? 'draft',
  dataJson: payload.dataJson,
  version: payload.version ?? undefined,
});

/** Khớp FE metadata + BE CreateCustomerCardDto.slug */
const CUSTOMER_CARD_SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function normalizeWidgetsPathToSlug(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

function pickOptionalCreateSlugFromDataJson(
  dataJson: Record<string, any> | undefined,
): string | undefined {
  const pathRaw = dataJson?.widgetsConfig?.path;
  if (typeof pathRaw !== 'string') return undefined;
  const n = normalizeWidgetsPathToSlug(pathRaw);
  if (!n || !CUSTOMER_CARD_SLUG_REGEX.test(n)) return undefined;
  return n;
}

const mapPayloadToCustomerCardRequest = (payload: EditorTemplatePayload): CreateCustomerCardDto => {
  const base: CreateCustomerCardDto = {
    name: payload.name,
    status: (payload.status as CreateCustomerCardDtoEnum.status) ?? CreateCustomerCardDtoEnum.status.DRAFT,
    dataJson: payload.dataJson ?? {},
    previewUrl: payload.thumbnailUrl ?? undefined,
  };
  /** Chỉ khi tạo mới: gửi slug nếu user đã nhập trong editor (không gửi khi cập nhật → đổi tên không đổi slug). */
  if (!payload.id) {
    const slug = pickOptionalCreateSlugFromDataJson(payload.dataJson);
    if (slug) {
      return { ...base, slug } as CreateCustomerCardDto & { slug: string };
    }
  }
  return base;
};

const normalizeCustomerCardResponse = (raw: any): EditorTemplateDetail => {
  const data = raw?.data ?? raw ?? {};
  const dataJson = data?.dataJson ?? {};

  return {
    id: data.id ?? '',
    name: data.name ?? 'Untitled card',
    description: '',
    category: null,
    visibility: null,
    status: data.status ?? 'draft',
    thumbnailUrl: data.previewUrl ?? undefined,
    dataJson: typeof dataJson === 'string' ? safeParseJson(dataJson) : dataJson,
    version: null,
    slug: data.slug ? String(data.slug) : undefined,
  };
};

export const fetchTemplateDetail = async (id: string): Promise<EditorTemplateDetail> => {
  const response = await CardTemplatesService.cardTemplateControllerFindOne({ id });
  return normalizeTemplateResponse(response);
};

export const fetchCustomerCardDetail = async (id: string): Promise<EditorTemplateDetail> => {
  const response = await CustomerCardsService.customerCardControllerFindOneCustomerCard({ id });
  return normalizeCustomerCardResponse(response);
};

export const saveDraft = async (payload: EditorTemplatePayload): Promise<PersistResult> => {
  const body = mapPayloadToRequest(payload);
  const response = payload.id
    ? await CardTemplatesService.cardTemplateControllerUpdate({ id: payload.id, requestBody: body as unknown as UpdateCardTemplateDto })
    : await CardTemplatesService.cardTemplateControllerCreate({ requestBody: body as CreateCardTemplateDto });

  const normalized = normalizeTemplateResponse(response);

  return {
    id: normalized.id || payload.id || '',
    status: normalized.status ?? 'draft',
    version: normalized.version ?? null,
  };
};

export const publishTemplate = async (payload: EditorTemplatePayload): Promise<PersistResult> => {
  const body = mapPayloadToRequest({ ...payload, status: 'published' });
  const response = payload.id
    ? await CardTemplatesService.cardTemplateControllerUpdate({ id: payload.id, requestBody: body as unknown as UpdateCardTemplateDto })
    : await CardTemplatesService.cardTemplateControllerCreate({ requestBody: body as CreateCardTemplateDto });

  const normalized = normalizeTemplateResponse(response);

  return {
    id: normalized.id || payload.id || '',
    status: normalized.status ?? 'published',
    version: normalized.version ?? null,
  };
};

export const saveCustomerCard = async (payload: EditorTemplatePayload): Promise<PersistResult> => {
  const body = mapPayloadToCustomerCardRequest(payload);
  const response = payload.id
    ? await CustomerCardsService.customerCardControllerUpdateCustomerCard({
        id: payload.id,
        requestBody: body as any,
      })
    : await CustomerCardsService.customerCardControllerCreateCustomerCard({
        requestBody: body as any,
      });

  const normalized = normalizeCustomerCardResponse(response);

  return {
    id: normalized.id || payload.id || '',
    status: (normalized.status as TemplateStatus) ?? 'draft',
    version: null,
  };
};

export const publishCustomerCard = async (payload: EditorTemplatePayload): Promise<PersistResult> => {
  return saveCustomerCard({ ...payload, status: 'published' });
};
