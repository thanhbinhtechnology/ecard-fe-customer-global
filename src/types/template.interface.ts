
import type { Theme } from '@/types/theme';
import { ETemplateId, ETemplateComponentType, ETemplateComponentFieldType, ETemplateBackgroundType } from '@/enums/template.enum';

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
/**
 * Template Component Definition - được định nghĩa trong constants
 */
export interface ITemplateComponent {
  id: ETemplateId;
  name: string;
  description: string;
  image: string;
  import: () => Promise<any>;
  defaultProps: Record<string, any>;
  form?: Record<string, ITemplateComponentField>;
}

export interface ITemplateComponentField {
  label: string;
  type: ETemplateComponentFieldType;
  required?: boolean;
}

/**
 * Template Component Instance - component được thêm vào canvas
 */
export interface ITemplateComponentInstance {
  id: string; // uuid
  key: ETemplateId; // template id key
  props: Record<string, any>; // component props
}

/**
 * Template Group - nhóm các template cùng loại
 */
export interface ITemplateGroup {
  [ETemplateComponentType.BANNER]?: ITemplateComponent[];
  [ETemplateComponentType.ALBUM]?: ITemplateComponent[];
  [ETemplateComponentType.THANKS]?: ITemplateComponent[];
  [ETemplateComponentType.MUSIC_ICON]?: ITemplateComponent[];
  [ETemplateComponentType.FORM_SUBMIT]?: ITemplateComponent[];
}

/**
 * Background Configuration
 */
export interface IBackgroundConfig {
  type: ETemplateBackgroundType;
  value: string | null;
}

/**
 * Editor State
 */
export interface IEditorState {
  components: ITemplateComponentInstance[];
  viewMode: 'mobile' | 'desktop';
  selectedComponentId: string | null;
  background: IBackgroundConfig;
  primaryColor?: string;
  theme?: Theme | null;
}

/**
 * Viewport Configuration
 */
export interface IViewportDimensions {
  width: number;
  height: number;
}

export interface IViewportConfig {
  mobile: IViewportDimensions;
  desktop: IViewportDimensions;
}

/**
 * Template Form Item - cấu hình cho form chỉnh sửa props
 */
export interface ITemplateFormItem {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'image' | 'number' | 'select' | 'color' | 'date';
  required?: boolean;
  defaultValue?: any;
  placeholder?: string;
  options?: Array<{ label: string; value: any }>;
  validation?: (value: any) => boolean | string;
}

/**
 * Template Component Props Schema - schema cho props của template
 */
export interface ITemplatePropsSchema {
  [propName: string]: ITemplateFormItem;
}

/**
 * Component Action Types
 */
export interface IComponentAction {
  type: 'move_up' | 'move_down' | 'delete' | 'duplicate';
  componentId: string;
}

/**
 * Template Resolver Result
 */
export interface ITemplateResolverResult {
  importFn: () => Promise<any>;
}
