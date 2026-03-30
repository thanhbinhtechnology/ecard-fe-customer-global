"use client";

import { useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Form } from "antd";
import { TEMPLATE_COMPONENTS } from "@/constants/template.constant";
import { ETemplateComponentFieldType, type ETemplateId } from "@/enums/template.enum";
import type { ITemplateComponent } from "@/types/template.interface";
import { updateComponentProps } from "@/stores/editorSlice";
import type { RootState, AppDispatch } from "@/stores/store";
import { FIELD_COMPONENTS } from "./form";

function findTemplate(templateId: ETemplateId): ITemplateComponent | null {
  for (const group of Object.values(TEMPLATE_COMPONENTS) as ITemplateComponent[][]) {
    const match = group?.find((tpl) => tpl.id === templateId);
    if (match) return match;
  }
  return null;
}

export function EditorSidebar() {
  const dispatch = useDispatch<AppDispatch>();
  const { components, selectedComponentId } = useSelector((state: RootState) => state.editor);

  const selectedInstance = useMemo(
    () => components.find((c) => c.id === selectedComponentId),
    [components, selectedComponentId]
  );

  const template = useMemo(
    () => (selectedInstance ? findTemplate(selectedInstance.key) : null),
    [selectedInstance]
  );

  const formSchema = template?.form ?? null;

  const handleChange = useCallback(
    (key: string, value: any) => {
      if (!selectedInstance) return;
      dispatch(updateComponentProps({ id: selectedInstance.id, props: { [key]: value } }));
    },
    [dispatch, selectedInstance]
  );

  return (
    <aside className="w-[380px] bg-white border-l border-gray-200 flex flex-col shrink-0">
      {/* Header */}
      <div className="px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined text-primary text-lg">
              {template ? 'edit_note' : 'touch_app'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-bold text-gray-900 truncate">
              {template?.name ?? "Chỉnh sửa"}
            </h3>
            <p className="text-xs text-gray-400 truncate">
              {template?.description ?? "Chọn thành phần trên thiệp để chỉnh sửa"}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {!selectedInstance && (
          <div className="flex flex-col items-center justify-center h-full px-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-3xl text-gray-300">
                ads_click
              </span>
            </div>
            <p className="text-sm font-medium text-gray-400 mb-1">Chưa chọn thành phần</p>
            <p className="text-xs text-gray-300">
              Nhấn vào thành phần trên thiệp để bắt đầu chỉnh sửa nội dung
            </p>
          </div>
        )}

        {selectedInstance && !formSchema && (
          <div className="flex flex-col items-center justify-center h-full px-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-orange-50 flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-3xl text-orange-300">
                construction
              </span>
            </div>
            <p className="text-sm font-medium text-gray-400">Chưa hỗ trợ chỉnh sửa</p>
            <p className="text-xs text-gray-300 mt-1">
              Thành phần này sẽ được hỗ trợ sớm
            </p>
          </div>
        )}

        {selectedInstance && formSchema && (
          <div className="p-5">
            <Form layout="vertical" className="space-y-1">
              {Object.entries(formSchema).map(([key, field]) => {
                const FieldComponent = FIELD_COMPONENTS[field.type as ETemplateComponentFieldType];

                if (!FieldComponent) {
                  return (
                    <div
                      key={key}
                      className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-xs text-yellow-700"
                    >
                      Chưa hỗ trợ: {field.type}
                    </div>
                  );
                }

                return (
                  <FieldComponent
                    key={key}
                    label={field.label}
                    required={field.required}
                    value={selectedInstance.props?.[key]}
                    onChange={(val) => handleChange(key, val)}
                  />
                );
              })}
            </Form>
          </div>
        )}
      </div>
    </aside>
  );
}
