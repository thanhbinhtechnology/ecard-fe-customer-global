"use client";

import dynamic from 'next/dynamic';
import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '@/stores/store';
import { selectComponent } from '@/stores/editorSlice';
import { ComponentActions } from './ComponentActions';
import { TEMPLATE_COMPONENTS } from '@/constants/template.constant';
import { ETemplateId } from '@/enums/template.enum';

const MUSIC_ICON_TEMPLATE_IDS = new Set<string>([
  ETemplateId.MUSIC_ICON_001,
  ETemplateId.MUSIC_ICON_002,
  ETemplateId.MUSIC_ICON_003,
  ETemplateId.MUSIC_ICON_004,
  ETemplateId.MUSIC_ICON_005,
  ETemplateId.MUSIC_ICON_006,
]);

const isMusicIconTemplateId = (templateId: ETemplateId) => MUSIC_ICON_TEMPLATE_IDS.has(templateId);

type TemplateRendererProps = {
  componentId: string;
  templateId: ETemplateId;
  props: Record<string, any>;
  isFirst: boolean;
  isLast: boolean;
  readonly?: boolean;
};

function resolveTemplate(templateId: ETemplateId): { importFn: () => Promise<any> } | null {
  for (const group of Object.values(TEMPLATE_COMPONENTS) as any[]) {
    const match = group.find((c: any) => c.id === templateId);
    if (match) {
      return { importFn: match.import };
    }
  }
  return null;
}

function getExportName(templateId: ETemplateId): string {
  // Convert like BANNER_001 -> Banner001, MUSIC_ICON_001 -> MusicIcon001
  const parts = String(templateId).split('_');
  if (parts.length === 0) return String(templateId);

  const numberPart = parts[parts.length - 1] || '';
  const nameParts = parts.slice(0, -1);
  const pascal = nameParts
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join('');
  const digits = numberPart.replace(/[^0-9]/g, '');

  return `${pascal}${digits}`;
}

export function TemplateRenderer({ componentId, templateId, props, isFirst, isLast, readonly = false }: TemplateRendererProps) {
  const dispatch = useDispatch<AppDispatch>();
  const selectedComponentId = useSelector((state: RootState) => state.editor.selectedComponentId);
  const isFloatingMusicIcon = isMusicIconTemplateId(templateId);
  const isSelected = !readonly && !isFloatingMusicIcon && selectedComponentId === componentId;

  const handleClick = (e: React.MouseEvent) => {
    if (readonly || isFloatingMusicIcon) return;
    e.stopPropagation();
    dispatch(selectComponent(componentId));
  };

  const DynamicComp = useMemo(() => {
    const tpl = resolveTemplate(templateId);
    if (!tpl) return null;
    const exportName = getExportName(templateId);
    return dynamic(
      () =>
        tpl.importFn().then((mod: any) => {
          const Comp = mod[exportName] || mod.default;
          if (!Comp) {
            throw new Error(`Export not found: ${exportName}`);
          }
          return Comp;
        }),
      {
        ssr: false,
        loading: () => (
          <div className="w-full h-40 animate-pulse bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 bg-[length:200%_100%]" />
        ),
      }
    );
  }, [templateId]);

  if (!DynamicComp) {
    // return (
    //   <div className="w-full p-4 text-center text-xs text-red-500">
    //     Component not found: {templateId}
    //   </div>
    // );
    return null;
  }

  return (
    <div
      onClick={readonly ? undefined : handleClick}
      className={isFloatingMusicIcon
        ? "fixed bottom-8 right-8 z-[9998]"
        : readonly
          ? "relative"
          : "relative cursor-pointer group"}
    >
      {/* Selection border overlay */}
      {!readonly && !isFloatingMusicIcon && isSelected && (
        <div className="absolute inset-0 border-4 border-primary pointer-events-none z-[9999]" />
      )}
      
      {/* Hover border overlay */}
      {!readonly && !isFloatingMusicIcon && !isSelected && (
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-gray-300 pointer-events-none z-[9999] transition-colors" />
      )}

      {!readonly && !isFloatingMusicIcon && isSelected && (
        <ComponentActions
          componentId={componentId}
          isFirst={isFirst}
          isLast={isLast}
        />
      )}
      <DynamicComp {...props} />
    </div>
  );
}
