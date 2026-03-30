"use client";

import { useCallback, useState, useEffect, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { v4 as uuidv4 } from "uuid";
import type { RootState, AppDispatch } from "@/stores/store";
import type { IViewportConfig } from "@/types/template.interface";
import {
  addComponent,
  setViewMode,
  type ViewMode,
  selectComponent,
} from "@/stores/editorSlice";
import { ETemplateBackgroundType } from "@/enums/template.enum";
import { TemplateRenderer } from "./TemplateRenderer";
import { TEMPLATE_COMPONENTS } from "@/constants/template.constant";
import { ETemplateId } from "@/enums/template.enum";
import { generateThemeFromPrimaryColor } from "@/lib/utils";
import { themeToCSS } from "@/lib/theme-utils";

function findTemplateById(
  id: string
): { key: ETemplateId; defaultProps: Record<string, any> } | null {
  for (const group of Object.values(TEMPLATE_COMPONENTS) as any[]) {
    const match = group.find((c: any) => c.id === id);
    if (match) {
      return {
        key: match.id as ETemplateId,
        defaultProps: match.defaultProps || {},
      };
    }
  }
  return null;
}

export function EditorCanvas() {
  const dispatch = useDispatch<AppDispatch>();
  const components = useSelector((state: RootState) => state.editor.components);
  const viewMode = useSelector((state: RootState) => state.editor.viewMode);
  const widgetsConfig = useSelector((state: RootState) => state.editor.widgetsConfig);
  const background = useSelector((state: RootState) => state.editor.background);

  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const themeStyles = useMemo(() => {
    if (widgetsConfig.theme) {
      return themeToCSS(widgetsConfig.theme);
    }
    if (widgetsConfig.primaryColor) {
      return themeToCSS(generateThemeFromPrimaryColor(widgetsConfig.primaryColor));
    }
    return themeToCSS(generateThemeFromPrimaryColor('#83040d'));
  }, [widgetsConfig.theme, widgetsConfig.primaryColor]);

  const backgroundStyle = useMemo((): React.CSSProperties => {
    if (background.type === ETemplateBackgroundType.IMAGE && background.value) {
      return {
        backgroundImage: `url('${background.value}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      };
    }
    if (background.type === ETemplateBackgroundType.COLOR && background.value) {
      return { backgroundColor: background.value };
    }
    return {};
  }, [background]);

  const frameDimensions: IViewportConfig = {
    mobile: { width: 390, height: 844 },
    desktop: { width: 1440, height: 900 },
  };

  const currentDimensions = frameDimensions[viewMode];

  useEffect(() => {
    const calculateScale = () => {
      if (!containerRef.current) return;

      const container = containerRef.current;
      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;

      const padding = 100;
      const maxWidth = containerWidth - padding;
      const maxHeight = containerHeight - padding;

      const scaleX = maxWidth / currentDimensions.width;
      const scaleY = maxHeight / currentDimensions.height;

      setScale(Math.min(scaleX, scaleY, 1));
    };

    calculateScale();
    window.addEventListener("resize", calculateScale);
    return () => window.removeEventListener("resize", calculateScale);
  }, [currentDimensions.width, currentDimensions.height]);

  const handleViewModeChange = (mode: ViewMode) => {
    dispatch(setViewMode(mode));
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      dispatch(selectComponent(null));
    }
  };

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      dispatch(selectComponent(null));
    }
  };

  const handleDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const types = e.dataTransfer.types;
    if (types.includes("componentid")) {
      setIsDraggingOver(true);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX;
    const y = e.clientY;

    if (x < rect.left || x >= rect.right || y < rect.top || y >= rect.bottom) {
      setIsDraggingOver(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDraggingOver(false);
      const componentId = e.dataTransfer.getData("componentId");
      if (!componentId) return;

      const tpl = findTemplateById(componentId);
      if (!tpl) return;

      dispatch(
        addComponent({
          id: uuidv4(),
          key: tpl.key,
          props: tpl.defaultProps,
        })
      );
    },
    [dispatch]
  );

  return (
    <section className="flex-1 bg-gray-100 relative overflow-hidden flex flex-col">
      <div
        ref={containerRef}
        className="flex-1 flex items-center justify-center p-8 overflow-hidden"
        onClick={handleContainerClick}
      >
        <div
          className="origin-center transition-all duration-300 flex-shrink-0"
          style={{
            transform: `scale(${scale})`,
            width: currentDimensions.width,
            height: currentDimensions.height,
          }}
        >
          <div
            className={`relative bg-white shadow-2xl overflow-hidden ${
              viewMode === "mobile"
                ? "rounded-[3.5rem] border-[12px] border-black ring-8 ring-gray-900/5"
                : "rounded-lg border border-gray-300"
            }`}
            style={{
              width: "100%",
              height: "100%",
            }}
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {isDraggingOver && (
              <div
                className="absolute inset-0 z-[999] pointer-events-none border-4 border-dashed border-primary bg-primary/5 flex items-center justify-center animate-pulse"
                style={{
                  borderRadius: viewMode === "mobile" ? "3.5rem" : "0.5rem",
                }}
              >
                <div className="bg-white px-8 py-6 rounded-2xl shadow-2xl border-2 border-primary flex flex-col items-center gap-3">
                  <span className="material-symbols-outlined text-6xl text-primary animate-bounce">
                    add_circle
                  </span>
                  <p className="text-lg font-bold text-primary">
                    Thả component vào đây
                  </p>
                </div>
              </div>
            )}

            <div
              className="w-full h-full overflow-y-auto no-scrollbar relative"
              onClick={handleCanvasClick}
              style={{
                backgroundColor: "#fffbf7",
                ...backgroundStyle,
                ...themeStyles,
                ["--viewport-height" as any]: `${currentDimensions.height}px`,
                ["--viewport-width" as any]: `${currentDimensions.width}px`,
              }}
            >
              {components.length === 0 && (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <span className="material-symbols-outlined !text-3xl mb-2">
                      add
                    </span>
                    <p className="text-2xl">Kéo thả thành phần vào đây</p>
                  </div>
                </div>
              )}
              {components.length > 0 && (
                <div className="flex flex-col">
                  {components.map((c, index) => (
                    <TemplateRenderer
                      key={c.id}
                      componentId={c.id}
                      templateId={c.key}
                      props={
                        c.key === ETemplateId.FORM_SUBMIT_001
                          ? { ...c.props, allowWeddingFormSubmit: false }
                          : c.props
                      }
                      isFirst={index === 0}
                      isLast={index === components.length - 1}
                    />
                  ))}
                </div>
              )}
            </div>

            {viewMode === "mobile" && (
              <div className="absolute z-[1000] top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl"></div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
