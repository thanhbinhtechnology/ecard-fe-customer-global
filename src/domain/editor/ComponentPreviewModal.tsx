"use client";

import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { v4 as uuidv4 } from "uuid";
import Draggable from "react-draggable";
import { TEMPLATE_COMPONENTS } from "@/constants/template.constant";
import { ETemplateId } from "@/enums/template.enum";
import { addComponent } from "@/stores/editorSlice";
import type { AppDispatch } from "@/stores/store";

type ComponentPreviewModalProps = {
  isOpen: boolean;
  componentId: string | null;
  onClose: () => void;
};

function getExportName(templateId: string): string {
  const parts = String(templateId).split("_");
  if (parts.length === 0) return String(templateId);
  const numberPart = parts[parts.length - 1] || "";
  const nameParts = parts.slice(0, -1);
  const pascal = nameParts
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join("");
  const digits = numberPart.replace(/[^0-9]/g, "");
  return `${pascal}${digits}`;
}

export function ComponentPreviewModal({
  isOpen,
  componentId,
  onClose,
}: ComponentPreviewModalProps) {
  const dispatch = useDispatch<AppDispatch>();
  const [componentData, setComponentData] = useState<any>(null);
  const [PreviewComponent, setPreviewComponent] = useState<any>(null);

  useEffect(() => {
    if (!isOpen || !componentId) return;

    let foundComponent = null;
    for (const group of Object.values(TEMPLATE_COMPONENTS) as any[]) {
      foundComponent = group.find((c: any) => c.id === componentId);
      if (foundComponent) break;
    }

    if (foundComponent) {
      setComponentData(foundComponent);
      const exportName = getExportName(foundComponent.id);
      foundComponent.import().then((mod: any) => {
        const Comp = mod[exportName] || mod.default || mod[Object.keys(mod)[0]];
        setPreviewComponent(() => Comp);
      });
    }
  }, [isOpen, componentId]);

  const handleAdd = () => {
    if (!componentData) return;
    dispatch(
      addComponent({
        id: uuidv4(),
        key: componentData.id as ETemplateId,
        props: componentData.defaultProps || {},
      })
    );
    onClose();
  };

  if (!isOpen || !componentData) return null;

  return (
    <Draggable handle=".drag-handle" defaultPosition={{ x: 0, y: 0 }}>
      <div className="fixed bottom-6 right-6 z-50 w-[340px]">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-gray-200">
          {/* Header */}
          <div className="drag-handle flex items-center justify-between px-4 py-3 border-b border-gray-100 shrink-0 cursor-move">
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-gray-900 truncate">
                {componentData.name}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="ml-2 w-7 h-7 flex items-center justify-center hover:bg-gray-100 rounded-lg transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-[18px] text-gray-400">close</span>
            </button>
          </div>

          {/* Description tooltip area */}
          {componentData.description && (
            <div className="px-4 py-2 bg-gray-50/80 border-b border-gray-100">
              <p className="text-[11px] text-gray-500 leading-relaxed">
                {componentData.description}
              </p>
            </div>
          )}

          {/* Preview - smaller, contained */}
          <div className="bg-gray-50 p-3">
            <div
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
              style={{ maxWidth: "600px", maxHeight: "500px" }}
            >
              <div className="w-full overflow-hidden">
                <div className="w-[200%] origin-top-left scale-50 pointer-events-none" style={{ height: "auto" }}>
                  {PreviewComponent ? (
                    <PreviewComponent {...(componentData.defaultProps || {})} />
                  ) : (
                    <div className="flex items-center justify-center min-h-[200px]">
                      <span className="material-symbols-outlined text-gray-300 text-2xl animate-pulse">
                        hourglass_empty
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-4 py-3 border-t border-gray-100 bg-white flex gap-2">
            <button
              onClick={onClose}
              className="flex-1 py-2 text-xs font-medium text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 active:scale-[0.97] transition-all"
            >
              Đóng
            </button>
            <button
              onClick={handleAdd}
              className="flex-1 py-2 text-xs font-medium text-white bg-blue-600 rounded-xl hover:bg-blue-700 active:scale-[0.97] transition-all flex items-center justify-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[14px]">add</span>
              Thêm vào thiệp
            </button>
          </div>
        </div>
      </div>
    </Draggable>
  );
}
