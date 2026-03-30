"use client";

import { useMemo } from "react";
import { TemplateRenderer } from "@/domain/editor/TemplateRenderer";
import { ETemplateBackgroundType, ETemplateId } from "@/enums/template.enum";
import { generateThemeFromPrimaryColor } from "@/lib/utils";
import { themeToCSS } from "@/lib/theme-utils";
import type { ITemplateComponentInstance, IWidgetsConfig } from "@/types/template.interface";
import type { Theme } from "@/types/theme";

const MUSIC_ICON_TEMPLATE_IDS = new Set<ETemplateId>([
  ETemplateId.MUSIC_ICON_001,
  ETemplateId.MUSIC_ICON_002,
  ETemplateId.MUSIC_ICON_003,
  ETemplateId.MUSIC_ICON_004,
  ETemplateId.MUSIC_ICON_005,
  ETemplateId.MUSIC_ICON_006,
]);

const FORM_SUBMIT_TEMPLATE_IDS = new Set<ETemplateId>([
  ETemplateId.FORM_SUBMIT_001,
]);

interface WeddingInvitationData {
  components?: ITemplateComponentInstance[];
  selectedMusicUrl?: string | null;
  background?: {
    type?: ETemplateBackgroundType;
    value?: string | null;
  } | string | null;
  widgetsConfig?: Partial<IWidgetsConfig> | null;
}

interface PageProps {
  dataJson?: WeddingInvitationData | null;
  invitationMeta?: {
    cardId?: string | null;
    customerBsId?: string | null;
    slug?: string | null;
  } | null;
}

const getBackgroundStyle = (background: WeddingInvitationData["background"]): React.CSSProperties => {
  if (!background) {
    return { backgroundColor: "#ffffff" };
  }

  if (typeof background === "string") {
    return background.startsWith("http")
      ? { backgroundImage: `url('${background}')`, backgroundSize: "cover", backgroundPosition: "center" }
      : { backgroundColor: background || "#ffffff" };
  }

  if (background.type === ETemplateBackgroundType.IMAGE && background.value) {
    return {
      backgroundImage: `url('${background.value}')`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    };
  }

  return { backgroundColor: background.value || "#ffffff" };
};

export default function WeddingInvitation({ dataJson, invitationMeta }: PageProps) {
  const widgetsConfig = dataJson?.widgetsConfig;
  const components = Array.isArray(dataJson?.components) ? dataJson.components : [];

  const theme: Theme | null = useMemo(() => {
    if (widgetsConfig?.theme) {
      return widgetsConfig.theme;
    }

    if (widgetsConfig?.primaryColor) {
      return generateThemeFromPrimaryColor(widgetsConfig.primaryColor);
    }

    return null;
  }, [widgetsConfig?.theme, widgetsConfig?.primaryColor]);

  const themeStyles = useMemo(() => {
    if (!theme) return {};
    return themeToCSS(theme);
  }, [theme]);

  const backgroundStyles = useMemo(() => getBackgroundStyle(dataJson?.background), [dataJson?.background]);

  return (
    <div className="template-001 relative bg-white max-w-full overflow-x-hidden" style={themeStyles}>
      <div className="w-full max-w-[420px] mx-auto" style={backgroundStyles}>
        {components
          .filter((component) => {
            if (!dataJson?.selectedMusicUrl && MUSIC_ICON_TEMPLATE_IDS.has(component.key as ETemplateId)) {
              return false;
            }
            return true;
          })
          .map((component, index, filteredComponents) => (
          <TemplateRenderer
            key={component.id}
            componentId={component.id}
            templateId={component.key as ETemplateId}
            props={MUSIC_ICON_TEMPLATE_IDS.has(component.key as ETemplateId)
              ? {
                  ...component.props,
                  audioSrc: dataJson?.selectedMusicUrl,
                }
              : FORM_SUBMIT_TEMPLATE_IDS.has(component.key as ETemplateId)
                ? {
                    ...component.props,
                    customerCardId: component.props?.customerCardId || invitationMeta?.cardId || "",
                    customerBsId: component.props?.customerBsId || invitationMeta?.customerBsId || "",
                    slug: component.props?.slug || invitationMeta?.slug || "",
                    allowWeddingFormSubmit: Boolean(invitationMeta?.cardId),
                  }
                : component.props}
            isFirst={index === 0}
            isLast={index === filteredComponents.length - 1}
            readonly
          />
        ))}
      </div>
    </div>
  );
}
