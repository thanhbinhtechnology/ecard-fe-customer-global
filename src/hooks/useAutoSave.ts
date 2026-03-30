import { useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '@/stores/store';
import {
  publishCustomerCard,
  publishTemplate,
  saveCustomerCard,
  saveDraft,
  type EditorTemplatePayload,
} from '@/services/editor.service';
import { setTemplateId, setTemplateMeta, setTemplateStatus, type TemplateStatus } from '@/stores/editorSlice';

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

interface UseAutoSaveOptions {
  type?: 'template' | 'customer-card' | 'invaitation';
  /** Reserved; auto-save is disabled — kept for call-site compatibility */
  enabled?: boolean;
}

export const useAutoSave = (options: UseAutoSaveOptions = {}) => {
  const { type = 'template' } = options;
  const dispatch = useDispatch();
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);

  const editorState = useSelector((state: RootState) => state.editor);

  const buildPayload = useCallback((): EditorTemplatePayload => {
    const dataJson = {
      components: editorState.components,
      background: editorState.background,
      selectedMusicUrl: editorState.selectedMusicUrl,
      widgetsConfig: editorState.widgetsConfig,
    };

    const defaultName =
      type === 'customer-card'
        ? editorState.templateName?.trim() || 'Thiệp mới'
        : editorState.templateName || editorState.widgetsConfig.path || 'Untitled template';

    return {
      id: editorState.templateId ?? undefined,
      name: defaultName,
      description: editorState.templateDescription || '',
      category: editorState.templateCategory || undefined,
      visibility: editorState.templateVisibility || undefined,
      status: editorState.templateStatus ?? 'draft',
      thumbnailUrl: editorState.widgetsConfig.thumbnail || undefined,
      dataJson,
      version: editorState.templateVersion ?? undefined,
    };
  }, [editorState, type]);

  const persistDraft = useCallback(
    async (payload: EditorTemplatePayload) => {
      try {
        setSaveStatus('saving');
        const result = type === 'customer-card' ? await saveCustomerCard(payload) : await saveDraft(payload);
        if (!editorState.templateId && result.id) {
          dispatch(setTemplateId(result.id));
        }
        dispatch(setTemplateStatus(result.status as TemplateStatus));
        dispatch(setTemplateMeta({ templateVersion: result.version ?? null }));
        setSaveStatus('saved');
        setLastSavedAt(new Date());
        setTimeout(() => setSaveStatus('idle'), 2000);
      } catch (error) {
        console.error('Save failed:', error);
        setSaveStatus('error');
      }
    },
    [dispatch, editorState.templateId, type]
  );

  // Auto-save đã tắt (trước đây: debounce 5s + hash dataJson/name/description, hạ published→draft khi có thay đổi).

  const saveNow = useCallback(async () => {
    const payload = buildPayload();
    await persistDraft(payload);
  }, [buildPayload, persistDraft]);

  const publish = useCallback(async () => {
    const payload = buildPayload();
    setIsPublishing(true);
    try {
      const result =
        type === 'customer-card'
          ? await publishCustomerCard({ ...payload, status: 'published' })
          : await publishTemplate({ ...payload, status: 'published' });
      dispatch(setTemplateId(result.id));
      dispatch(setTemplateStatus('published'));
      dispatch(setTemplateMeta({ templateVersion: result.version ?? null }));
      setLastSavedAt(new Date());
    } catch (error) {
      console.error('Publish failed:', error);
      setSaveStatus('error');
      throw error;
    } finally {
      setIsPublishing(false);
    }
  }, [buildPayload, dispatch, type]);

  const markAsDraft = useCallback(async () => {
    const payload = buildPayload();
    setIsPublishing(true);
    try {
      const result =
        type === 'customer-card'
          ? await saveCustomerCard({ ...payload, status: 'draft' })
          : await saveDraft({ ...payload, status: 'draft' });
      dispatch(setTemplateId(result.id));
      dispatch(setTemplateStatus('draft'));
      dispatch(setTemplateMeta({ templateVersion: result.version ?? null }));
      setLastSavedAt(new Date());
    } finally {
      setIsPublishing(false);
    }
  }, [buildPayload, dispatch, type]);

  return {
    saveStatus,
    lastSavedAt,
    saveNow,
    preparePayload: buildPayload,
    templateStatus: editorState.templateStatus,
    templateId: editorState.templateId,
    templateName: editorState.templateName,
    isPublishing,
    publish,
    markAsDraft,
  };
};
