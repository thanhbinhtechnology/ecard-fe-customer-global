import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ETemplateBackgroundType, ETemplateId } from '@/enums/template.enum';
import type { IEditorState, ITemplateComponentInstance, IBackgroundConfig } from '@/types/template.interface';
import type { Theme } from '@/types/theme';
import { DEFAULT_MUSIC_ICON_URL } from '@/constants/template.constant';
import {
  DEFAULT_MUSIC_ICON_TEMPLATE_ID,
  resolveMusicIconTemplateId,
  resolveMusicIconUrl,
} from '@/components/templates/iconmusic';

export type { ITemplateComponentInstance };
export type ViewMode = 'mobile' | 'desktop';

export interface IWidgetsConfig {
  path: string;
  primaryColor: string;        // Màu chủ đạo được chọn
  thumbnail?: string;
  musicIcon?: string;
  shareMetaTitle?: string;
  shareMetaDescription?: string;
  shareMetaImage?: string;
  shareMetaCanonicalUrl?: string;
  shareMetaRedirectUrl?: string;
  theme?: Theme | null;  // Theme đã được customize, null nếu dùng auto-generate
}

export type TemplateStatus = 'draft' | 'published' | 'archived';

// Local shared types for media management
type ManagedImage = {
  id: string;
  url: string;
  publicId?: string;
  description?: string;
  tags?: string[];
  createdAt?: string;
  size?: number;
};

interface ISong {
  id: string;
  name: string;
  url: string;
  uploadedAt: string;
  description?: string;
}

interface EditorState extends IEditorState {
  selectedMusicUrl: string | null;
  selectedMusicId: string | null;
  widgetsConfig: IWidgetsConfig;
  templateId: string | null;
  templateStatus: TemplateStatus | null;
  templateName: string;
  templateDescription: string;
  templateCategory: string | null;
  templateVisibility: 'public' | 'business_private' | null;
  templateVersion: number | null;
  imagesList: ManagedImage[];
  musicList: ISong[];
}

const MUSIC_ICON_TEMPLATE_IDS: ETemplateId[] = [
  ETemplateId.MUSIC_ICON_001,
  ETemplateId.MUSIC_ICON_002,
  ETemplateId.MUSIC_ICON_003,
  ETemplateId.MUSIC_ICON_004,
  ETemplateId.MUSIC_ICON_005,
  ETemplateId.MUSIC_ICON_006,
];

const isMusicIconTemplate = (key: ETemplateId | string) =>
  MUSIC_ICON_TEMPLATE_IDS.includes(key as ETemplateId);

const upsertMusicIconComponent = (
  components: ITemplateComponentInstance[],
  templateId: ETemplateId
) => {
  const existed = components.find((item) => isMusicIconTemplate(item.key));
  const normalized = components.filter((item) => !isMusicIconTemplate(item.key));

  normalized.push({
    id: existed?.id ?? crypto.randomUUID(),
    key: templateId,
    props: existed?.props ?? {},
  });

  return normalized;
};

const initialState: EditorState = {
  components: [],
  viewMode: 'mobile',
  selectedComponentId: null,
  background: {
    type: ETemplateBackgroundType.COLOR,
    value: "",
  },
  selectedMusicUrl: null,
  selectedMusicId: null,
  widgetsConfig: {
    path: '',
    primaryColor: '#83040d',
    thumbnail: undefined,
    musicIcon: DEFAULT_MUSIC_ICON_URL,
    shareMetaTitle: undefined,
    shareMetaDescription: undefined,
    shareMetaImage: undefined,
    shareMetaCanonicalUrl: undefined,
    shareMetaRedirectUrl: undefined,
    theme: null,
  },
  templateId: null,
  templateStatus: 'draft',
  templateName: 'Untitled template',
  templateDescription: '',
  templateCategory: null,
  templateVisibility: 'public',
  templateVersion: null,
  imagesList: [],
  musicList: [],
};

const editorSlice = createSlice({
  name: 'editor',
  initialState,
  reducers: {
    addComponent(state, action: PayloadAction<ITemplateComponentInstance>) {
      state.components.push(action.payload);
    },
    clearComponents(state) {
      state.components = [];
      state.selectedComponentId = null;
    },
    setViewMode(state, action: PayloadAction<ViewMode>) {
      state.viewMode = action.payload;
    },
    selectComponent(state, action: PayloadAction<string | null>) {
      state.selectedComponentId = action.payload;
    },
    moveComponentUp(state, action: PayloadAction<string>) {
      const index = state.components.findIndex((c) => c.id === action.payload);
      if (index > 0) {
        const temp = state.components[index];
        state.components[index] = state.components[index - 1];
        state.components[index - 1] = temp;
      }
    },
    moveComponentDown(state, action: PayloadAction<string>) {
      const index = state.components.findIndex((c) => c.id === action.payload);
      if (index >= 0 && index < state.components.length - 1) {
        const temp = state.components[index];
        state.components[index] = state.components[index + 1];
        state.components[index + 1] = temp;
      }
    },
    deleteComponent(state, action: PayloadAction<string>) {
      state.components = state.components.filter((c) => c.id !== action.payload);
      if (state.selectedComponentId === action.payload) {
        state.selectedComponentId = null;
      }
    },
    duplicateComponent(state, action: PayloadAction<string>) {
      const index = state.components.findIndex((c) => c.id === action.payload);
      if (index >= 0) {
        const original = state.components[index];
        const duplicate = {
          ...original,
          id: crypto.randomUUID(),
        };
        state.components.splice(index + 1, 0, duplicate);
      }
    },
    updateComponentProps(
      state,
      action: PayloadAction<{ id: string; props: Record<string, any> }>
    ) {
      const target = state.components.find((c) => c.id === action.payload.id);
      if (target) {
        target.props = {
          ...target.props,
          ...action.payload.props,
        };
      }
    },
    updateBackground(state, action: PayloadAction<IBackgroundConfig>) {
      state.background = action.payload;
    },
    setSelectedMusicUrl(state, action: PayloadAction<string | null>) {
      state.selectedMusicUrl = action.payload;
    },
    setSelectedMusicId(state, action: PayloadAction<string | null>) {
      state.selectedMusicId = action.payload;
    },
    setImagesList(state, action: PayloadAction<ManagedImage[]>) {
      state.imagesList = action.payload;
    },
    setMusicList(state, action: PayloadAction<ISong[]>) {
      state.musicList = action.payload;
    },
    updateWidgetsConfig(state, action: PayloadAction<IWidgetsConfig>) {
      state.widgetsConfig = action.payload;
    },
    upsertMusicIconComponentByTemplateId(
      state,
      action: PayloadAction<{ templateId: ETemplateId; props?: Record<string, any> }>
    ) {
      const existed = state.components.find((item) => isMusicIconTemplate(item.key));
      state.components = state.components.filter((item) => !isMusicIconTemplate(item.key));
      state.components.push({
        id: existed?.id ?? crypto.randomUUID(),
        key: action.payload.templateId,
        props: {
          ...(existed?.props ?? {}),
          ...(action.payload.props ?? {}),
        },
      });
    },
    hydrateEditor(
      state,
      action: PayloadAction<
        Partial<EditorState> & {
          components?: ITemplateComponentInstance[];
          background?: IBackgroundConfig;
          widgetsConfig?: IWidgetsConfig;
        }
      >
    ) {
      const incomingComponents = action.payload.components ?? initialState.components;
      const incomingWidgetsConfig = action.payload.widgetsConfig ?? initialState.widgetsConfig;
      const existedMusicIconComponent = incomingComponents.find((item) => isMusicIconTemplate(item.key));
      const resolvedMusicIconTemplateId = (existedMusicIconComponent?.key as ETemplateId | undefined) ?? resolveMusicIconTemplateId(
        incomingWidgetsConfig.musicIcon ?? DEFAULT_MUSIC_ICON_URL
      );

      state.components = upsertMusicIconComponent(
        incomingComponents,
        resolvedMusicIconTemplateId ?? DEFAULT_MUSIC_ICON_TEMPLATE_ID
      );
      state.viewMode = action.payload.viewMode ?? initialState.viewMode;
      state.selectedComponentId = action.payload.selectedComponentId ?? initialState.selectedComponentId;
      state.background = action.payload.background ?? initialState.background;
      state.selectedMusicUrl = action.payload.selectedMusicUrl ?? initialState.selectedMusicUrl;
      state.selectedMusicId = action.payload.selectedMusicId ?? initialState.selectedMusicId;
      state.widgetsConfig = {
        ...incomingWidgetsConfig,
        musicIcon: resolveMusicIconUrl(resolvedMusicIconTemplateId),
      };
      state.templateId = action.payload.templateId ?? initialState.templateId;
      state.templateStatus = action.payload.templateStatus ?? initialState.templateStatus;
      state.templateName = action.payload.templateName ?? initialState.templateName;
      state.templateDescription = action.payload.templateDescription ?? initialState.templateDescription;
      state.templateCategory = action.payload.templateCategory ?? initialState.templateCategory;
      state.templateVisibility = action.payload.templateVisibility ?? initialState.templateVisibility;
      state.templateVersion = action.payload.templateVersion ?? initialState.templateVersion;
      state.imagesList = action.payload.imagesList ?? initialState.imagesList;
      state.musicList = action.payload.musicList ?? initialState.musicList;
    },
    resetEditor(state) {
      state.components = upsertMusicIconComponent(
        initialState.components,
        DEFAULT_MUSIC_ICON_TEMPLATE_ID
      );
      state.viewMode = initialState.viewMode;
      state.selectedComponentId = initialState.selectedComponentId;
      state.background = initialState.background;
      state.selectedMusicUrl = initialState.selectedMusicUrl;
      state.selectedMusicId = initialState.selectedMusicId;
      state.widgetsConfig = initialState.widgetsConfig;
      state.templateId = initialState.templateId;
      state.templateStatus = initialState.templateStatus;
      state.templateName = initialState.templateName;
      state.templateDescription = initialState.templateDescription;
      state.templateCategory = initialState.templateCategory;
      state.templateVisibility = initialState.templateVisibility;
      state.templateVersion = initialState.templateVersion;
      state.imagesList = initialState.imagesList;
      state.musicList = initialState.musicList;
    },
    setTemplateStatus(state, action: PayloadAction<TemplateStatus>) {
      state.templateStatus = action.payload;
    },
    setTemplateMeta(
      state,
      action: PayloadAction<{
        templateName?: string;
        templateDescription?: string;
        templateCategory?: string | null;
        templateVisibility?: 'public' | 'business_private' | null;
        templateVersion?: number | null;
      }>
    ) {
      state.templateName = action.payload.templateName ?? state.templateName;
      state.templateDescription = action.payload.templateDescription ?? state.templateDescription;
      state.templateCategory = action.payload.templateCategory ?? state.templateCategory;
      state.templateVisibility = action.payload.templateVisibility ?? state.templateVisibility;
      state.templateVersion = action.payload.templateVersion ?? state.templateVersion;
    },
    setTemplateId(state, action: PayloadAction<string>) {
      state.templateId = action.payload;
    },
  },
});

export const {
  addComponent,
  clearComponents,
  setViewMode,
  selectComponent,
  moveComponentUp,
  moveComponentDown,
  deleteComponent,
  duplicateComponent,
  updateComponentProps,
  updateBackground,
  setSelectedMusicUrl,
  setSelectedMusicId,
  setImagesList,
  setMusicList,
  updateWidgetsConfig,
  upsertMusicIconComponentByTemplateId,
  hydrateEditor,
  resetEditor,
  setTemplateStatus,
  setTemplateMeta,
  setTemplateId,
} = editorSlice.actions;
export default editorSlice.reducer;
