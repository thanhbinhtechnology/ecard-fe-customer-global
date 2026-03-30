'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Alert, Spin } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '@/stores/store';
import { EditorHeader } from '@/domain/editor/EditorHeader';
import { EditorToolbar } from '@/domain/editor/EditorToolbar';
import { EditorCanvas } from '@/domain/editor/EditorCanvas';
import { EditorSidebar } from '@/domain/editor/EditorSidebar';
import type { EditorDrawerId } from '@/domain/editor/EditorDrawerContext';
import { EditorDrawerProvider } from '@/domain/editor/EditorDrawerContext';
import { ComponentPreviewModal } from '@/domain/editor/ComponentPreviewModal';
import { BaseDrawer } from '@/domain/editor/drawer/BaseDrawer';
import { ComponentsDrawerContent } from '@/domain/editor/drawer/ComponentsDrawerContent';
import { TemplatesDrawerContent } from '@/domain/editor/drawer';
import { ImagesDrawerContent } from '@/domain/editor/drawer/ImagesDrawerContent';
import { MusicDrawerContent } from '@/domain/editor/drawer/MusicDrawerContent';
import { WidgetsDrawerContent } from '@/domain/editor/drawer/WidgetsDrawerContent';
import { fetchCustomerCardDetail, fetchTemplateDetail } from '@/services/editor.service';
import { hydrateEditor, resetEditor, setImagesList, setMusicList, setSelectedMusicId } from '@/stores/editorSlice';
import { ETemplateBackgroundType } from '@/enums/template.enum';
import { MusicManagementService } from '@/lib/api/services/MusicManagementService';
import { fetchEditorImagesByCard } from '@/domain/editor/imageList';

interface EditorPageProps {
  params: {
    type: string;
    id: string;
  };
}

export default function EditorPage({ params }: EditorPageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch();
  const { type, id } = params;
  const selectedMusicUrl = useSelector((state: RootState) => state.editor.selectedMusicUrl);
  const musicList = useSelector((state: RootState) => state.editor.musicList);

  const [activeDrawer, setActiveDrawer] = useState<EditorDrawerId | null>(null);
  const [previewComponentId, setPreviewComponentId] = useState<string | null>(null);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (type !== 'template' && type !== 'invaitation' && type !== 'card') {
      router.replace('/studio/templates');
      return;
    }

    // Reset state when switching template
    dispatch(resetEditor());
  }, [dispatch, router, type]);

  useEffect(() => {
    if (type === 'invaitation') return;

    const loadEditorData = async () => {
      setLoading(true);
      setLoadError(null);
      try {
        const templateId = searchParams.get('templateId');
        const detail =
          type === 'template'
            ? id === 'new'
              ? templateId
                ? await fetchTemplateDetail(templateId)
                : null
              : await fetchTemplateDetail(id)
            : id === 'new'
              ? templateId
                ? await fetchTemplateDetail(templateId)
                : null
              : await fetchCustomerCardDetail(id);

        if (!detail) {
          return;
        }

        const dataJson = detail.dataJson ?? {};
        const baseWidgets =
          dataJson.widgetsConfig ??
          {
            path: '',
            primaryColor: undefined,
            thumbnail: undefined,
            musicIcon: undefined,
            shareMetaTitle: undefined,
            shareMetaDescription: undefined,
            shareMetaImage: undefined,
            shareMetaCanonicalUrl: undefined,
            shareMetaRedirectUrl: undefined,
          };
        const mergedWidgets =
          type === 'card' && detail.slug
            ? { ...baseWidgets, path: baseWidgets.path || detail.slug }
            : baseWidgets;

        dispatch(
          hydrateEditor({
            templateId: id === 'new' ? null : detail.id,
            templateStatus: id === 'new' && type === 'card' ? 'draft' : (detail.status as any) ?? 'draft',
            templateName:
              id === 'new' && type === 'card'
                ? 'Thiệp mới'
                : detail.name ?? (type === 'card' ? 'Thiệp mới' : 'Untitled template'),
            templateDescription: detail.description ?? '',
            templateCategory: detail.category ?? null,
            templateVisibility: detail.visibility ?? null,
            templateVersion: detail.version ?? null,
            components: dataJson.components ?? [],
            viewMode: dataJson.viewMode ?? 'mobile',
            selectedComponentId: dataJson.selectedComponentId ?? null,
            background: dataJson.background ?? { type: ETemplateBackgroundType.COLOR, value: '' },
            selectedMusicUrl: dataJson.selectedMusicUrl ?? null,
            widgetsConfig: mergedWidgets,
          })
        );
      } catch (error) {
        console.error('Failed to load editor data:', error);
        setLoadError(type === 'card' ? 'Không thể tải thiệp. Vui lòng thử lại.' : 'Không thể tải template. Vui lòng thử lại.');
      } finally {
        setLoading(false);
      }
    };

    loadEditorData();
  }, [dispatch, id, searchParams, type]);

  // Prefetch images and music lists on first editor load
  useEffect(() => {
    const folder = 'cards';

    const fetchLists = async () => {
      try {
        const [imagesList, musicRes]: any[] = await Promise.all([
          fetchEditorImagesByCard({ cardId: id !== 'new' ? id : undefined, folder, page: 1, limit: 50 }),
          MusicManagementService.musicControllerFindAll({ page: 1, limit: 50 }),
        ]);

        const musicList = (musicRes?.data?.data || musicRes?.data || musicRes || [])
          .map((music: any) => ({
            id: music.id || music._id || music.publicId,
            url: music.urlMusic || music.secureUrl || music.musicUrl,
            name: music.name || music.title || 'Untitled',
            description: music.description,
            uploadedAt: music.createdAt
              ? new Date(music.createdAt).toISOString().split('T')[0]
              : new Date().toISOString().split('T')[0],
          }));

        dispatch(setImagesList(imagesList));
        dispatch(setMusicList(musicList));

        // Derive selected music id from persisted URL, if available
        if (selectedMusicUrl) {
          const selected = musicList.find((m: { url: string; }) => m.url === selectedMusicUrl);
          dispatch(setSelectedMusicId(selected ? selected.id : null));
        }
      } catch (e) {
        console.error('Failed to prefetch media lists:', e);
      }
    };

    fetchLists();
    return () => { 
      dispatch(setImagesList([]));
      dispatch(setMusicList([]));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, id]);

  // When template's selectedMusicUrl is hydrated, derive and set selectedMusicId
  useEffect(() => {
    if (!selectedMusicUrl || !musicList || musicList.length === 0) return;
    const selected = musicList.find((m) => m.url === selectedMusicUrl);
    dispatch(setSelectedMusicId(selected ? selected.id : null));
  }, [dispatch, musicList, selectedMusicUrl]);

  const handlePreviewComponent = (componentId: string) => {
    setPreviewComponentId(componentId);
    setIsPreviewModalOpen(true);
  };

  const drawerTitles: Record<EditorDrawerId, string> = {
    components: 'Thành phần',
    templates: 'Mẫu thiệp',
    images: 'Hình ảnh',
    music: 'Âm nhạc',
    widgets: 'Cấu hình',
      bg: 'Nền',
  };

  const renderDrawerContent = () => {
    switch (activeDrawer) {
      case 'components':
        return <ComponentsDrawerContent onPreview={handlePreviewComponent} />;
      case 'templates':
        return <TemplatesDrawerContent />;
      case 'images':
        return <ImagesDrawerContent />;
      case 'music':
        return <MusicDrawerContent />;
      case 'widgets':
        return <WidgetsDrawerContent />;
      default:
        return null;
    }
  };

  if (type === 'invaitation') {
    return (
      <div className="flex h-screen items-center justify-center bg-background-light">
        <Alert
          message="Trình chỉnh sửa Invitation đang được phát triển"
          description="Chúng tôi sẽ sớm cập nhật tính năng này."
          type="info"
          showIcon
        />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background-light overflow-hidden flex-col relative">
      {loading && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-white/70 backdrop-blur-sm">
          <Spin tip={type === 'card' ? 'Đang tải thiệp...' : 'Đang tải template...'} size="large" />
        </div>
      )}

      <EditorHeader createMode={id === 'new'} entityType={type === 'card' ? 'customer-card' : 'template'} />

      {loadError ? (
        <div className="flex-1 flex items-center justify-center">
          <Alert message={loadError} type="error" showIcon />
        </div>
      ) : (
        <EditorDrawerProvider openDrawer={(drawerId) => setActiveDrawer(drawerId)}>
          <div className="flex flex-1 overflow-hidden">
            <EditorToolbar activeDrawer={activeDrawer} onDrawerChange={setActiveDrawer} />
            <BaseDrawer
              isOpen={activeDrawer !== null}
              onClose={() => setActiveDrawer(null)}
              title={activeDrawer ? drawerTitles[activeDrawer] : ''}
            >
              {renderDrawerContent()}
            </BaseDrawer>
            <EditorCanvas />
            <EditorSidebar />
          </div>
        </EditorDrawerProvider>
      )}

      <ComponentPreviewModal
        isOpen={isPreviewModalOpen}
        componentId={previewComponentId}
        onClose={() => {
          setIsPreviewModalOpen(false);
          setPreviewComponentId(null);
        }}
      />
    </div>
  );
}
