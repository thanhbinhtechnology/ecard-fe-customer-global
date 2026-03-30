'use client';

import { useState, useEffect, useMemo, type ChangeEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'next/navigation';
import { Form, Input, Button, ColorPicker, Collapse, message, Modal, Spin } from 'antd';
import {
  UploadOutlined,
  DeleteOutlined,
  ScissorOutlined,
  PictureOutlined,
  ShareAltOutlined,
  FileTextOutlined,
  ExportOutlined,
} from '@ant-design/icons';
import { updateWidgetsConfig, updateBackground, setTemplateMeta, setImagesList, type IWidgetsConfig } from '@/stores/editorSlice';
import type { RootState, AppDispatch } from '@/stores/store';
import { ETemplateBackgroundType } from '@/enums/template.enum';
import { generateThemeFromPrimaryColor } from '@/lib/utils';
import Image from 'next/image';
import CropImageModal from './CropImageModal';
import ImageSelectionModal from './ImageSelectionModal';
import UploadImagesModal from './UploadImagesModal';
import { ImageManagementService } from '@/lib/api/services/ImageManagementService';
import { useEditorCardId } from '../useEditorCardId';
import { fetchEditorImagesByCard } from '../imageList';
import { CustomerCardsService } from '@/lib/api/services/CustomerCardsService';
import { createShareMeta, getShareMetaBySlug, updateShareMetaBySlug } from '@/services/shareMeta.service';
import { checkCustomerCardSlugAvailability } from '@/services/customerCardSlug.service';

const { TextArea } = Input;

// Predefined color presets - simple, direct selection
const COLOR_PRESETS = [
  { name: 'Đỏ đô', color: '#83040d' },
  { name: 'Cam', color: '#FF8C42' },
  { name: 'Vàng', color: '#FFCC00' },
  { name: 'Xanh lá', color: '#315125' },
  { name: 'Xanh ngọc', color: '#00B4D8' },
  { name: 'Xanh dương', color: '#4080BE' },
  { name: 'Tím', color: '#BB66FF' },
  { name: 'Hồng', color: '#FF77CC' },
  { name: 'Nâu', color: '#D4A574' },
  { name: 'Xám', color: '#8A8A8A' },
];

// Background image presets
const BG_IMAGE_PRESETS = [
  {
    id: 'no-image',
    name: 'Không chọn',
    url: '',
  },
  {
    id: 'img-1',
    name: 'Hoa lá',
    url: 'https://images.unsplash.com/photo-1606011346156-e03cedf5f700?w=400&h=300&fit=crop',
  },
  {
    id: 'img-2',
    name: 'Thiên nhiên',
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=300&fit=crop',
  },
];

const DEFAULT_OG_IMAGE_PATH = '/assets/images/letter.png';
const DEFAULT_SHARE_TITLE =
  'Trân trọng kính mời bạn đến dự lễ cưới của chúng tôi';
const DEFAULT_SHARE_DESCRIPTION =
  'Chúng tôi rất vui được chia sẻ khoảnh khắc đặc biệt này. Trân trọng kính mời bạn đến tham dự lễ cưới và chung vui cùng gia đình chúng tôi.';

function slugifyFromCardName(name: string): string {
  const fallback = `thiep-${Date.now().toString(36)}`;
  const base = name?.trim() || fallback;
  const normalized = base
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
  return normalized || fallback;
}

function normalizeSlugInput(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

/** Khớp với validate BE (UpdateCustomerCardDto.slug) */
const SLUG_FORMAT_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Ô slug trống → dùng slug server (không đổi); hoặc nhập lại đúng slug hiện tại → không coi là đổi. */
function isSlugUnchangedForMeta(pathRaw: string, serverCardSlug: string | null | undefined): boolean {
  if (!serverCardSlug) return false;
  const fromInput = normalizeSlugInput(pathRaw);
  if (!fromInput) return true;
  return fromInput === serverCardSlug;
}

function usePublicSiteBase(): string {
  return useMemo(() => {
    const env = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ?? '';
    if (env) return env;
    if (typeof window !== 'undefined') return window.location.origin.replace(/\/$/, '');
    return '';
  }, []);
}

export function WidgetsDrawerContent() {
  const dispatch = useDispatch<AppDispatch>();
  const params = useParams<{ type?: string }>();
  const isCardEditor = params?.type === 'card';
  const siteBase = usePublicSiteBase();
  const cardId = useEditorCardId();
  const widgetsConfig = useSelector((state: RootState) => state.editor.widgetsConfig);
  const background = useSelector((state: RootState) => state.editor.background);
  const templateName = useSelector((state: RootState) => state.editor.templateName);
  const imagesList = useSelector((state: RootState) => state.editor.imagesList);
  const [form] = Form.useForm();
  const [primaryColor, setPrimaryColor] = useState<string>(widgetsConfig.primaryColor || '#83040d');
  const [isThumbnailPickerOpen, setIsThumbnailPickerOpen] = useState(false);
  const [isThumbnailUploadOpen, setIsThumbnailUploadOpen] = useState(false);
  const [isThumbCropOpen, setIsThumbCropOpen] = useState(false);
  const [isThumbCropSaving, setIsThumbCropSaving] = useState(false);
  const [isShareMetaSaving, setIsShareMetaSaving] = useState(false);
  const [isShareMetaModalOpen, setIsShareMetaModalOpen] = useState(false);
  // null = not checked yet, false = doesn't exist, true = exists
  const [shareMetaExists, setShareMetaExists] = useState<boolean | null>(null);
  const [isCheckingShareMeta, setIsCheckingShareMeta] = useState(false);
  // cached record from initial check so we can prefill form without race condition
  const [cachedShareMeta, setCachedShareMeta] = useState<any>(null);
  const [serverCardSlug, setServerCardSlug] = useState<string | null>(null);
  const [shareMetaSlugError, setShareMetaSlugError] = useState<string | null>(null);
  const [shareMetaSlugChecking, setShareMetaSlugChecking] = useState(false);

  /**
   * Thiệp đã lưu: `path` trong store hoặc `serverCardSlug` từ API giữ cố định — không gắn link với tên thiệp.
   * Chỉ khi chưa có path và chưa tải được slug server (hoặc thiệp mới) mới gợi ý từ tên.
   */
  const previewSlug = useMemo(() => {
    const raw = widgetsConfig.path?.trim();
    if (raw) return raw;
    if (serverCardSlug) return serverCardSlug;
    return slugifyFromCardName(templateName);
  }, [widgetsConfig.path, serverCardSlug, templateName]);

  /** Ưu tiên: chỉnh sửa trong editor (store) → đã lưu trên server (cache fetch) → mặc định */
  const effectiveShareTitle = useMemo(() => {
    const fromStore = widgetsConfig.shareMetaTitle?.trim();
    if (fromStore) return fromStore;
    const fromApi = typeof cachedShareMeta?.title === 'string' ? cachedShareMeta.title.trim() : '';
    if (fromApi) return fromApi;
    return DEFAULT_SHARE_TITLE;
  }, [widgetsConfig.shareMetaTitle, cachedShareMeta]);

  const effectiveShareDescription = useMemo(() => {
    const fromStore = widgetsConfig.shareMetaDescription?.trim();
    if (fromStore) return fromStore;
    const fromApi =
      typeof cachedShareMeta?.description === 'string' ? cachedShareMeta.description.trim() : '';
    if (fromApi) return fromApi;
    return DEFAULT_SHARE_DESCRIPTION;
  }, [widgetsConfig.shareMetaDescription, cachedShareMeta]);

  const previewImageSrc = useMemo(() => {
    const thumb = widgetsConfig.thumbnail?.trim();
    if (thumb) return thumb;
    const origin =
      typeof window !== 'undefined' ? window.location.origin : siteBase || '';
    return origin ? `${origin}${DEFAULT_OG_IMAGE_PATH}` : DEFAULT_OG_IMAGE_PATH;
  }, [widgetsConfig.thumbnail, siteBase]);

  const previewLinkDisplay = siteBase ? `${siteBase}/${previewSlug}` : `/${previewSlug}`;

  // On mount: silently check if share meta already exists for this card's slug
  useEffect(() => {
    if (!cardId) {
      setServerCardSlug(null);
      return;
    }
    let cancelled = false;

    (async () => {
      setIsCheckingShareMeta(true);
      if (!cancelled) {
        setCachedShareMeta(null);
        setShareMetaExists(null);
      }
      try {
        const response: any = await CustomerCardsService.customerCardControllerFindOneCustomerCard({ id: cardId });
        const cardData = response?.data ?? response ?? {};
        const slug = String(cardData?.slug ?? '').trim();
        if (!cancelled) setServerCardSlug(slug || null);
        if (!slug || cancelled) {
          if (!cancelled) setShareMetaExists(null);
          return;
        }

        try {
          const record = await getShareMetaBySlug(slug);
          if (!cancelled) {
            setCachedShareMeta(record);
            setShareMetaExists(true);
          }
        } catch (metaErr: any) {
          if (!cancelled) {
            if (metaErr?.response?.status === 404) {
              setCachedShareMeta(null);
              setShareMetaExists(false);
            } else {
              setShareMetaExists(null);
            }
          }
        }
      } catch {
        if (!cancelled) {
          setServerCardSlug(null);
          setCachedShareMeta(null);
        }
        // card not found or no network — leave shareMetaExists as null
      } finally {
        if (!cancelled) setIsCheckingShareMeta(false);
      }
    })();

    return () => { cancelled = true; };
  }, [cardId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync form values from store (only on mount or when store changes externally)
  useEffect(() => {
    form.setFieldsValue({ templateName });
    if (widgetsConfig.primaryColor) {
      setPrimaryColor(widgetsConfig.primaryColor);
    }
  }, [widgetsConfig, templateName, form]);

  const saveToStore = (updates: Partial<IWidgetsConfig>) => {
    const config: IWidgetsConfig = {
      path: updates.path ?? widgetsConfig.path,
      primaryColor: updates.primaryColor ?? widgetsConfig.primaryColor,
      thumbnail: updates.thumbnail ?? widgetsConfig.thumbnail,
      musicIcon: updates.musicIcon ?? widgetsConfig.musicIcon,
      shareMetaTitle: updates.shareMetaTitle ?? widgetsConfig.shareMetaTitle,
      shareMetaDescription: updates.shareMetaDescription ?? widgetsConfig.shareMetaDescription,
      shareMetaImage: updates.shareMetaImage ?? widgetsConfig.shareMetaImage,
      shareMetaCanonicalUrl: updates.shareMetaCanonicalUrl ?? widgetsConfig.shareMetaCanonicalUrl,
      shareMetaRedirectUrl: updates.shareMetaRedirectUrl ?? widgetsConfig.shareMetaRedirectUrl,
      theme: updates.theme !== undefined ? updates.theme : widgetsConfig.theme,
    };
    dispatch(updateWidgetsConfig(config));
  };

  const resolveCardIdentity = async () => {
    if (!cardId) {
      throw new Error('Không tìm thấy cardId của thiệp hiện tại.');
    }

    const response: any = await CustomerCardsService.customerCardControllerFindOneCustomerCard({ id: cardId });
    const cardData = response?.data ?? response ?? {};
    const slug = String(cardData?.slug ?? '').trim();
    const customerBsId = String(cardData?.customerBsId ?? '').trim();
    const businessId = cardData?.businessId ? String(cardData.businessId) : undefined;

    if (!slug) {
      throw new Error('Thiệp chưa có slug để tạo metadata chia sẻ.');
    }

    return { slug, customerBsId, businessId };
  };

  const getHttpStatus = (error: any): number | undefined => error?.response?.status;

  const validateShareMetaSlugWithServer = async (): Promise<
    { ok: true; normalized: string } | { ok: false; message: string }
  > => {
    if (!cardId) {
      return { ok: false, message: 'Chưa có thiệp để lưu.' };
    }

    let serverSlug = serverCardSlug ?? '';
    if (!serverSlug) {
      try {
        const idents = await resolveCardIdentity();
        serverSlug = idents.slug;
      } catch {
        return { ok: false, message: 'Không đọc được đường dẫn thiệp hiện tại.' };
      }
    }

    const normalized =
      normalizeSlugInput(widgetsConfig.path || '') ||
      serverSlug ||
      slugifyFromCardName(templateName);

    if (!SLUG_FORMAT_REGEX.test(normalized)) {
      return {
        ok: false,
        message: 'Đường dẫn chỉ gồm chữ thường, số và dấu gạch ngang.',
      };
    }

    if (isSlugUnchangedForMeta(widgetsConfig.path, serverSlug)) {
      return { ok: true, normalized: serverSlug };
    }

    try {
      const { available } = await checkCustomerCardSlugAvailability({
        slug: normalized,
        excludeCardId: cardId,
      });
      if (!available) {
        return {
          ok: false,
          message: 'Đường dẫn này đã được sử dụng. Vui lòng chọn đường dẫn khác.',
        };
      }
    } catch (e: any) {
      const raw = e?.response?.data?.message ?? e?.message ?? 'Không kiểm tra được đường dẫn. Vui lòng thử lại.';
      const msg = Array.isArray(raw) ? raw[0] : String(raw);
      return { ok: false, message: msg };
    }

    return { ok: true, normalized };
  };

  const handleShareMetaSlugBlur = async () => {
    if (!isShareMetaModalOpen) return;

    if (!cardId) {
      const fromInput = normalizeSlugInput(widgetsConfig.path || '');
      if (!fromInput) {
        setShareMetaSlugError(null);
        return;
      }
      if (!SLUG_FORMAT_REGEX.test(fromInput)) {
        setShareMetaSlugError('Đường dẫn chỉ gồm chữ thường, số và dấu gạch ngang.');
        return;
      }
      setShareMetaSlugChecking(true);
      setShareMetaSlugError(null);
      try {
        const { available } = await checkCustomerCardSlugAvailability({ slug: fromInput });
        if (!available) {
          setShareMetaSlugError('Đường dẫn này đã được sử dụng. Vui lòng chọn đường dẫn khác.');
        }
      } catch (e: any) {
        const raw =
          e?.response?.data?.message ??
          e?.message ??
          'Không kiểm tra được đường dẫn. Vui lòng thử lại.';
        setShareMetaSlugError(Array.isArray(raw) ? raw[0] : String(raw));
      } finally {
        setShareMetaSlugChecking(false);
      }
      return;
    }

    let serverSlug = serverCardSlug ?? '';
    if (!serverSlug) {
      try {
        const idents = await resolveCardIdentity();
        serverSlug = idents.slug;
      } catch {
        return;
      }
    }

    const normalized =
      normalizeSlugInput(widgetsConfig.path || '') ||
      serverSlug ||
      slugifyFromCardName(templateName);

    if (!SLUG_FORMAT_REGEX.test(normalized)) {
      setShareMetaSlugError('Đường dẫn chỉ gồm chữ thường, số và dấu gạch ngang.');
      return;
    }

    if (isSlugUnchangedForMeta(widgetsConfig.path, serverSlug)) {
      setShareMetaSlugError(null);
      return;
    }

    setShareMetaSlugChecking(true);
    setShareMetaSlugError(null);
    try {
      const { available } = await checkCustomerCardSlugAvailability({
        slug: normalized,
        excludeCardId: cardId,
      });
      if (!available) {
        setShareMetaSlugError('Đường dẫn này đã được sử dụng. Vui lòng chọn đường dẫn khác.');
      }
    } catch (e: any) {
      const raw =
        e?.response?.data?.message ?? e?.message ?? 'Không kiểm tra được đường dẫn. Vui lòng thử lại.';
      setShareMetaSlugError(Array.isArray(raw) ? raw[0] : String(raw));
    } finally {
      setShareMetaSlugChecking(false);
    }
  };

  const closeShareMetaModal = () => {
    setIsShareMetaModalOpen(false);
    setShareMetaSlugError(null);
    setShareMetaSlugChecking(false);
  };

  // Prefill from cached API data when opening the modal
  const handleOpenShareMetaModal = () => {
    setShareMetaSlugError(null);
    if (shareMetaExists && cachedShareMeta) {
      saveToStore({
        shareMetaTitle: cachedShareMeta.title ?? '',
        shareMetaDescription: cachedShareMeta.description ?? '',
      });
    }
    setIsShareMetaModalOpen(true);
  };

  const handleSaveShareMeta = async () => {
    if (!cardId) {
      message.warning('Hãy lưu thiệp trước, sau đó bạn mới có thể lưu thông tin hiển thị khi chia sẻ link.');
      return;
    }

    setIsShareMetaSaving(true);
    try {
      const slugCheck = await validateShareMetaSlugWithServer();
      if (!slugCheck.ok) {
        setShareMetaSlugError(slugCheck.message);
        message.error(slugCheck.message);
        return;
      }
      setShareMetaSlugError(null);
      const normalizedSlug = slugCheck.normalized;

      const { slug: serverSlug, businessId } = await resolveCardIdentity();

      if (normalizedSlug !== serverSlug) {
        await CustomerCardsService.customerCardControllerUpdateCustomerCard({
          id: cardId,
          requestBody: { slug: normalizedSlug } as any,
        });
        saveToStore({ path: normalizedSlug });
        setServerCardSlug(normalizedSlug);
      } else {
        saveToStore({ path: serverSlug });
      }

      const titleEffective = widgetsConfig.shareMetaTitle?.trim() || DEFAULT_SHARE_TITLE;
      const descriptionEffective =
        widgetsConfig.shareMetaDescription?.trim() || DEFAULT_SHARE_DESCRIPTION;
      const thumb = widgetsConfig.thumbnail?.trim();
      const defaultImgAbsolute = siteBase
        ? `${siteBase}${DEFAULT_OG_IMAGE_PATH}`
        : typeof window !== 'undefined'
          ? `${window.location.origin}${DEFAULT_OG_IMAGE_PATH}`
          : undefined;
      const imageEffective = thumb || defaultImgAbsolute;

      const canonicalAndRedirect =
        (siteBase ? `${siteBase}/${normalizedSlug}` : undefined) ||
        (typeof window !== 'undefined'
          ? `${window.location.origin}/${normalizedSlug}`
          : undefined);

      const payload = {
        slug: normalizedSlug,
        title: titleEffective,
        description: descriptionEffective,
        image: imageEffective,
        canonicalUrl: canonicalAndRedirect,
        redirectUrl: canonicalAndRedirect,
        businessId,
      };

      try {
        await updateShareMetaBySlug(normalizedSlug, payload);
      } catch (error: any) {
        if (getHttpStatus(error) === 404) {
          await createShareMeta(payload);
        } else {
          throw error;
        }
      }

      message.success('Đã lưu thông tin hiển thị khi chia sẻ link.');
      setShareMetaExists(true);
      setCachedShareMeta(payload);
      setShareMetaSlugError(null);
      setIsShareMetaModalOpen(false);
    } catch (error: any) {
      console.error(error);
      message.error(error?.message || 'Không thể lưu thông tin chia sẻ. Vui lòng thử lại.');
    } finally {
      setIsShareMetaSaving(false);
    }
  };

  // Handle primary color change
  const handlePrimaryColorSelect = (color: string) => {
    setPrimaryColor(color);
    const theme = generateThemeFromPrimaryColor(color);
    saveToStore({ primaryColor: color, theme });
  };

  const handleCustomColorChange = (colorObj: any) => {
    const color = colorObj.toHexString();
    handlePrimaryColorSelect(color);
  };

  // Background handlers

  const handleBgImageSelect = (url: string) => {
    dispatch(updateBackground({
      type: ETemplateBackgroundType.IMAGE,
      value: url || null,
    }));
  };

  const handleTemplateNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(setTemplateMeta({ templateName: e.target.value }));
  };

  const refreshImagesList = async () => {
    try {
      const mapped = await fetchEditorImagesByCard({ cardId, folder: 'cards', page: 1, limit: 100 });
      dispatch(setImagesList(mapped));
      return mapped;
    } catch (e) {
      console.error(e);
      return [];
    }
  };

  const applyThumbnail = (thumbnailUrl: string) => {
    saveToStore({ thumbnail: thumbnailUrl });
  };

  const handleOpenThumbnailLibrary = () => {
    if (imagesList.length === 0) {
      message.info('Chưa có ảnh trong kho, hãy tải ảnh ở panel Hình ảnh trước.');
      return;
    }
    setIsThumbnailPickerOpen(true);
  };

  const handleRemoveThumbnail = () => {
    saveToStore({ thumbnail: '' });
  };

  const handleSaveThumbnailCrop = async (blob: Blob, mimeType: string) => {
    if (!widgetsConfig.thumbnail) return;
    setIsThumbCropSaving(true);
    try {
      const ext = mimeType === 'image/png' ? 'png' : 'jpg';
      const croppedFile = new File([blob], `thumbnail-cropped-${Date.now()}.${ext}`, {
        type: mimeType || 'image/jpeg',
      });

      const uploadRes: any = await ImageManagementService.imageManagementControllerUploadImage({
        formData: {
          file: croppedFile,
          cardId,
          folder: 'cards',
          tags: ['cards', 'thumbnail'],
          description: 'Widgets thumbnail cropped',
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
      const fallbackUrl = latestImages?.[0]?.url || widgetsConfig.thumbnail;
      applyThumbnail(uploadedUrl || fallbackUrl || widgetsConfig.thumbnail);
      setIsThumbCropOpen(false);
      message.success('Đã cắt và cập nhật ảnh đại diện');
    } catch (e) {
      console.error(e);
      message.error('Không thể cắt ảnh lúc này. Vui lòng thử lại');
    } finally {
      setIsThumbCropSaving(false);
    }
  };


  return (
    <div className="h-full overflow-y-auto">
      {/* Template name */}
      <div className="px-5 pt-5 pb-3">
        <Form form={form} layout="vertical" className="mb-0">
          <Form.Item
            label={<span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Tên thiệp</span>}
            name="templateName"
            className="mb-0"
          >
            <Input
              placeholder="Nhập tên thiệp"
              onChange={handleTemplateNameChange}
              className="rounded-lg"
            />
          </Form.Item>
        </Form>
      </div>

      <Collapse
        defaultActiveKey={
          isCardEditor ? ['color', 'bg', 'thumbnail', 'share-meta'] : ['color', 'bg', 'thumbnail']
        }
        ghost
        expandIcon={({ isActive }) => <span className={`material-symbols-outlined text-sm text-gray-400 transition-transform ${isActive ? 'rotate-180' : ''}`}>expand_more</span>}
        className="config-collapse"
        items={[
          {
            key: 'color',
            label: (
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base text-gray-500">palette</span>
                <span className="text-sm font-semibold text-gray-700">Màu chủ đạo</span>
              </div>
            ),
            children: (
              <div className="space-y-3">
                <div className="grid grid-cols-5 gap-2">
                  {COLOR_PRESETS.map((preset) => (
                    <button
                      key={preset.color}
                      onClick={() => handlePrimaryColorSelect(preset.color)}
                      className={`group flex flex-col items-center gap-1 transition-all ${
                        primaryColor === preset.color ? 'scale-110' : 'hover:scale-105'
                      }`}
                      title={preset.name}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl shadow-sm transition-all ${
                          primaryColor === preset.color
                            ? 'ring-2 ring-offset-2 ring-blue-500 shadow-md'
                            : 'border border-gray-200 group-hover:shadow-md'
                        }`}
                        style={{ backgroundColor: preset.color }}
                      />
                      <span className="text-[10px] text-gray-500 leading-tight">{preset.name}</span>
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <ColorPicker
                    value={primaryColor}
                    onChange={handleCustomColorChange}
                    size="small"
                    showText
                  />
                  <span className="text-xs text-gray-400">hoặc chọn màu tùy ý</span>
                </div>
              </div>
            ),
          },
          {
            key: 'bg',
            label: (
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base text-gray-500">format_paint</span>
                <span className="text-sm font-semibold text-gray-700">Ảnh nền</span>
              </div>
            ),
            children: (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {BG_IMAGE_PRESETS.map((image) => {
                    const isSelected = background.type === 'image' && background.value === (image.url || null);
                    return (
                      <button
                        key={image.id}
                        onClick={() => handleBgImageSelect(image.url)}
                        className={`flex flex-col items-center gap-1.5 p-2 rounded-lg border-2 transition-all ${
                          isSelected
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-100 hover:border-gray-300'
                        }`}
                      >
                        {image.url ? (
                          <div className="w-full h-16 rounded-md overflow-hidden relative">
                            <Image
                              src={image.url}
                              alt={image.name}
                              fill
                              className="object-cover"
                              sizes="160px"
                            />
                          </div>
                        ) : (
                          <div className="w-full h-16 rounded-md bg-gray-50 border border-dashed border-gray-300 flex items-center justify-center">
                            <span className="material-symbols-outlined text-gray-300">block</span>
                          </div>
                        )}
                        <span className="text-[10px] text-gray-500">{image.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ),
          },
          {
            key: 'thumbnail',
            collapsible: 'disabled',
            showArrow: false,
            label: (
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base text-gray-500">image</span>
                <span className="text-sm font-semibold text-gray-700">Ảnh đại diện</span>
              </div>
            ),
            children: (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Button
                    icon={<UploadOutlined />}
                    size="small"
                    onClick={() => setIsThumbnailUploadOpen(true)}
                  >
                    Tải từ máy
                  </Button>

                  <Button
                    icon={<PictureOutlined />}
                    size="small"
                    onClick={handleOpenThumbnailLibrary}
                  >
                    Chọn từ kho
                  </Button>
                </div>

                {widgetsConfig.thumbnail ? (
                  <div className="relative group w-full max-w-[220px] aspect-[16/10] rounded-lg overflow-hidden border border-gray-200">
                    <Image
                      src={widgetsConfig.thumbnail}
                      alt="Thumbnail"
                      fill
                      className="object-cover"
                      sizes="220px"
                    />

                    <button
                      type="button"
                      onClick={() => setIsThumbCropOpen(true)}
                      disabled={isThumbCropSaving}
                      className="absolute top-2 left-2 w-7 h-7 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-60"
                      title="Cắt ảnh"
                    >
                      <ScissorOutlined style={{ fontSize: 12 }} />
                    </button>

                    <button
                      type="button"
                      onClick={handleOpenThumbnailLibrary}
                      className="absolute top-2 right-2 w-7 h-7 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Đổi ảnh"
                    >
                      <PictureOutlined style={{ fontSize: 12 }} />
                    </button>

                    <button
                      type="button"
                      onClick={handleRemoveThumbnail}
                      className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Xóa ảnh"
                    >
                      <DeleteOutlined style={{ fontSize: 12 }} />
                    </button>
                  </div>
                ) : (
                  <div className="w-full max-w-[220px] aspect-[16/10] rounded-lg border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center text-xs text-gray-400">
                    Chưa có ảnh đại diện
                  </div>
                )}

                <ImageSelectionModal
                  isOpen={isThumbnailPickerOpen}
                  images={imagesList}
                  selectedIds={
                    widgetsConfig.thumbnail
                      ? [imagesList.find((img) => img.url === widgetsConfig.thumbnail)?.id || widgetsConfig.thumbnail]
                      : []
                  }
                  multiSelect={false}
                  onConfirm={(selectedIds) => {
                    const selectedImg = imagesList.find((img) => img.id === selectedIds[0]);
                    if (selectedImg?.url) {
                      applyThumbnail(selectedImg.url);
                    }
                    setIsThumbnailPickerOpen(false);
                  }}
                  onCancel={() => setIsThumbnailPickerOpen(false)}
                />

                <UploadImagesModal
                  isOpen={isThumbnailUploadOpen}
                  onClose={() => setIsThumbnailUploadOpen(false)}
                  onUploaded={async () => {
                    setIsThumbnailUploadOpen(false);
                    const latest = await refreshImagesList();
                    if (latest.length > 0) {
                      setIsThumbnailPickerOpen(true);
                    }
                  }}
                  tags={['cards', 'thumbnail']}
                  folder="cards"
                />

                {widgetsConfig.thumbnail && (
                  <CropImageModal
                    isOpen={isThumbCropOpen}
                    imageSrc={widgetsConfig.thumbnail}
                    initialMimeType={widgetsConfig.thumbnail.endsWith('.png') ? 'image/png' : 'image/jpeg'}
                    onClose={() => setIsThumbCropOpen(false)}
                    onSave={handleSaveThumbnailCrop}
                  />
                )}
              </div>
            ),
          },
          ...(isCardEditor
            ? [
                {
                  key: 'share-meta',
                  collapsible: 'disabled' as const,
                  showArrow: false,
                  label: (
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-base text-gray-500">share</span>
                      <span className="text-sm font-semibold text-gray-700">Chia sẻ link</span>
                    </div>
                  ),
                  children: (
                    <div className="space-y-4">
                      <p className="text-xs text-gray-500 leading-relaxed">
                        Khi gửi link thiệp qua Zalo hay Facebook, người nhận sẽ thấy ảnh, tiêu đề và dòng mô tả như bên dưới.
                        Bạn không bắt buộc phải chỉnh — nếu để trống, chúng tôi dùng nội dung và ảnh mặc định.
                      </p>

                      <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
                        <div className="px-3 py-2 border-b border-gray-100 bg-gray-50/90">
                          <p className="text-[11px] text-blue-600 truncate" title={previewLinkDisplay}>
                            {previewLinkDisplay}
                          </p>
                        </div>
                        <div className="p-3 space-y-2">
                          <div className="relative w-full aspect-[1200/630] max-h-[140px] rounded-lg overflow-hidden bg-gray-100 border border-gray-100">
                            {/* 9:16 */}
                            <Image
                              src={previewImageSrc}
                              alt=""
                              className="object-cover"
                              sizes="(max-width: 400px) 100vw, 320px"
                              width={1200}
                              height={630}
                              unoptimized={/^https?:\/\//i.test(previewImageSrc)}
                            />
                          </div>
                          <p className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2">
                            {effectiveShareTitle}
                          </p>
                          <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                            {effectiveShareDescription}
                          </p>
                        </div>
                      </div>

                      <Button
                        type={shareMetaExists ? 'default' : 'primary'}
                        icon={<ShareAltOutlined />}
                        onClick={handleOpenShareMetaModal}
                        loading={isCheckingShareMeta}
                        block
                      >
                        {shareMetaExists ? 'Chỉnh tiêu đề, mô tả và đường dẫn' : 'Thiết lập tiêu đề, mô tả và đường dẫn'}
                      </Button>
                    </div>
                  ),
                },
              ]
            : []),
        ]}
      />

      <Modal
        title={(
          <div className="flex items-center gap-2">
            <ShareAltOutlined />
            <span>Thông tin hiển thị khi chia sẻ link</span>
          </div>
        )}
        open={isShareMetaModalOpen}
        onCancel={closeShareMetaModal}
        styles={{
          body: {
            maxHeight: 'calc(100dvh - 220px)',
            overflowY: 'auto',
            overflowX: 'hidden',
            paddingRight: 4,
          },
        }}
        footer={[
          <Button key="cancel" onClick={closeShareMetaModal}>
            Đóng
          </Button>,
          <Button
            key="save"
            type="primary"
            onClick={handleSaveShareMeta}
            loading={isShareMetaSaving}
            disabled={Boolean(shareMetaSlugError) || shareMetaSlugChecking || isShareMetaSaving}
            icon={<ExportOutlined />}
          >
            Lưu thông tin chia sẻ
          </Button>,
        ]}
      >
        <div className="space-y-4">
          {!cardId ? (
            <p className="text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2 leading-relaxed">
              Bạn đang tạo thiệp mới: có thể nhập đường dẫn bên dưới — khi bạn lưu thiệp lần đầu, đường dẫn hợp lệ sẽ được gắn cố định. Sau đó, đổi tên thiệp sẽ không tự đổi đường dẫn. Nút &quot;Lưu thông tin chia sẻ&quot; chỉ dùng được sau khi thiệp đã được lưu.
            </p>
          ) : null}

          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">Tiêu đề</label>
            <Input
              prefix={<FileTextOutlined className="text-gray-400" />}
              placeholder={DEFAULT_SHARE_TITLE}
              value={widgetsConfig.shareMetaTitle || ''}
              onChange={(e) => saveToStore({ shareMetaTitle: e.target.value })}
            />
            <p className="mt-1 text-[11px] text-gray-400">Để trống sẽ dùng câu mời mặc định.</p>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">Mô tả ngắn</label>
            <TextArea
              placeholder={DEFAULT_SHARE_DESCRIPTION}
              rows={3}
              value={widgetsConfig.shareMetaDescription || ''}
              onChange={(e) => saveToStore({ shareMetaDescription: e.target.value })}
            />
            <p className="mt-1 text-[11px] text-gray-400">Hiển thị dưới tiêu đề trên bản xem trước link.</p>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">Đường dẫn (slug)</label>
            <Input
              placeholder={
                serverCardSlug ||
                slugifyFromCardName(templateName)
              }
              value={widgetsConfig.path || ''}
              status={shareMetaSlugError ? 'error' : undefined}
              suffix={
                shareMetaSlugChecking ? (
                  <Spin size="small" className="!text-gray-400" aria-label="Đang kiểm tra đường dẫn" />
                ) : null
              }
              onChange={(e) => {
                setShareMetaSlugError(null);
                saveToStore({ path: e.target.value });
              }}
              onBlur={handleShareMetaSlugBlur}
            />
            {shareMetaSlugError ? (
              <p className="mt-1 text-[11px] text-red-500">{shareMetaSlugError}</p>
            ) : (
              <p className="mt-1 text-[11px] text-gray-400">
                Chỉ dùng chữ thường, số và dấu gạch ngang. Rời khỏi ô để kiểm tra trùng trên máy chủ (định dạng sai báo ngay tại đây). Với thiệp đã lưu: để trống hoặc giữ nguyên đường dẫn hiện tại sẽ không báo trùng.
              </p>
            )}
          </div>

          <p className="text-[11px] text-gray-400 border-t border-gray-100 pt-3">
            Ảnh trên link chia sẻ lấy từ ảnh đại diện ở phần trên. Nếu chưa chọn ảnh, sẽ dùng hình phong bì mặc định. Địa chỉ đầy đủ của trang thiệp được tạo tự động theo đường dẫn này.
          </p>
        </div>
      </Modal>
    </div>
  );
}
