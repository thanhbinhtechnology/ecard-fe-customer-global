"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { message, Button, Input, Space, Tag, Tooltip } from "antd";
import {
  ArrowLeftOutlined,
  EditOutlined,
  EyeOutlined,
  MessageOutlined,
  RollbackOutlined,
  SaveOutlined,
  SendOutlined,
} from "@ant-design/icons";
import { useAutoSave } from "@/hooks/useAutoSave";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { setTemplateMeta } from "@/stores/editorSlice";
import type { AppDispatch, RootState } from "@/stores/store";

interface EditorHeaderProps {
  createMode: boolean;
  entityType?: 'template' | 'customer-card';
}

export function EditorHeader({ createMode, entityType = 'template' }: EditorHeaderProps) {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const widgetsPath = useSelector((state: RootState) => state.editor.widgetsConfig.path?.trim() ?? "");
  const {
    saveNow,
    publish,
    markAsDraft,
    templateStatus,
    templateId,
    templateName,
    isPublishing,
  } = useAutoSave({ type: entityType });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isTemplate = entityType === 'template';
  const listPath = isTemplate ? "/studio/templates" : "/studio/cards";
  const entityLabel = isTemplate ? "Mẫu thiệp" : "Thiệp khách hàng";
  const canView = !createMode && Boolean(templateId);
  const cardSlugForGreetings = widgetsPath?.trim() ?? "";
  const slugLooksLikeUuid =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cardSlugForGreetings);
  const canOpenGreetings =
    !isTemplate && Boolean(cardSlugForGreetings) && !slugLooksLikeUuid;
  const [isEditingName, setIsEditingName] = useState(false);
  const [draftName, setDraftName] = useState(templateName || '');
  const nameCommitLockRef = useRef(false);

  useEffect(() => {
    if (!isEditingName) {
      setDraftName(templateName || '');
    }
  }, [templateName, isEditingName]);

  const getViewConfig = () => {
    if (!templateId) {
      return null;
    }

    if (isTemplate) {
      return {
        label: "Xem thiệp",
        href: `/templates/preview/${templateId}`,
      };
    }

    const linkKey = widgetsPath || templateId;
    if (!linkKey) {
      return null;
    }

    if (templateStatus === "published") {
      return {
        label: "Xem thiệp",
        href: `/${linkKey}`,
      };
    }

    return {
      label: "Xem trước",
      href: `/cards/preview/${linkKey}`,
    };
  };

  const handleView = () => {
    const viewConfig = getViewConfig();
    if (!viewConfig) return;
    window.open(viewConfig.href, "_blank", "noopener,noreferrer");
  };

  const handleOpenGreetings = () => {
    if (!canOpenGreetings || typeof window === "undefined") return;
    const href = `${window.location.origin}/greetings/${encodeURIComponent(cardSlugForGreetings)}`;
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const handlePublish = async () => {
    try {
      setIsSubmitting(true);
      await publish();
      message.success(isTemplate ? "Mẫu thiệp đã được xuất bản" : "Thiệp đã được xuất bản");
      // navigate to list
      router.replace(listPath);
    } catch (error) {
      console.error("Submit failed:", error);
      message.error("Có lỗi xảy ra khi xuất bản");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSave = async () => {
    try {
      await saveNow();
      message.success(isTemplate ? "Mẫu thiệp đã được lưu thành công" : "Thiệp đã được lưu thành công");
      router.replace(listPath);
    } catch (error) {
      console.error("Save failed:", error);
      message.error("Có lỗi xảy ra khi lưu");
    }
  };

  const handleMoveToDraft = async () => {
    try {
      setIsSubmitting(true);
      await markAsDraft();
      message.success("Đã chuyển trạng thái về nháp");
      router.replace(listPath);
    } catch (error) {
      console.error("Move to draft failed:", error);
      message.error("Không thể chuyển trạng thái về nháp");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStartEditName = () => {
    setDraftName(templateName || '');
    setIsEditingName(true);
  };

  const handleCancelEditName = () => {
    setDraftName(templateName || '');
    setIsEditingName(false);
  };

  const handleCommitName = async () => {
    if (nameCommitLockRef.current) return;
    nameCommitLockRef.current = true;

    const defaultName = isTemplate ? 'Mẫu chưa đặt tên' : 'Thiệp chưa đặt tên';
    const nextName = (draftName || '').trim() || defaultName;

    try {
      dispatch(setTemplateMeta({ templateName: nextName }));
      setIsEditingName(false);
      // await saveNow();
      // message.success('Đã cập nhật tên thiệp');
    } catch (error) {
      console.error('Update template name failed:', error);
      message.error('Không thể lưu tên thiệp');
    } finally {
      setTimeout(() => {
        nameCommitLockRef.current = false;
      }, 0);
    }
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-30 shadow-sm shrink-0">
      <div className="flex items-center gap-4 min-w-[240px]">
        <Link href={listPath}>
          <Button
            shape="circle"
            icon={<ArrowLeftOutlined />}
            className="!border-gray-200 !bg-white shadow-sm hover:!bg-gray-50"
          />
        </Link>
        <div className="flex flex-col">
          {!isEditingName ? (
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-gray-900">
                {templateName || (isTemplate ? "Mẫu chưa đặt tên" : "Thiệp chưa đặt tên")}
              </h2>
              <Tooltip title="Đổi tên">
                <Button
                  type="text"
                  shape="circle"
                  size="small"
                  icon={<EditOutlined />}
                  className="text-gray-500 hover:!bg-gray-100"
                  onClick={handleStartEditName}
                />
              </Tooltip>
            </div>
          ) : (
            <Input
              autoFocus
              size="small"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              onBlur={handleCommitName}
              onPressEnter={handleCommitName}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  e.preventDefault();
                  handleCancelEditName();
                }
              }}
              className="w-[300px] !rounded-lg"
              placeholder={isTemplate ? 'Nhập tên mẫu thiệp' : 'Nhập tên thiệp'}
            />
          )}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              {entityLabel}
            </span>
            <Tag
              color={templateStatus === "published" ? "green" : "default"}
              className="text-[10px] font-semibold"
            >
              {templateStatus === "published" ? "Đã xuất bản" : "Nháp"}
            </Tag>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* <div className="flex items-center bg-gray-50 rounded-lg p-1">
          <button className="p-2 hover:bg-white rounded transition-all"><span className="material-symbols-outlined text-[20px]">undo</span></button>
          <button className="p-2 hover:bg-white rounded transition-all"><span className="material-symbols-outlined text-[20px]">redo</span></button>
        </div>
        <div className="flex items-center gap-2 text-gray-400">
          {getSaveStatusUI()}
        </div> */}
      </div>

      <Space size={8} className="min-w-[240px] justify-end">
        {canView && (
          <Button
            onClick={handleView}
            disabled={isSubmitting || isPublishing}
            icon={<EyeOutlined />}
            className="!h-9 !rounded-xl !border-gray-200 !bg-gray-50 !px-4 !font-semibold !text-gray-700 hover:!bg-gray-100"
          >
            {getViewConfig()?.label ?? "Xem thiệp"}
          </Button>
        )}
        {canOpenGreetings && (
          <Button
            onClick={handleOpenGreetings}
            disabled={isSubmitting || isPublishing}
            icon={<MessageOutlined />}
            className="!h-9 !rounded-xl !border-gray-200 !bg-gray-50 !px-4 !font-semibold !text-gray-700 hover:!bg-gray-100"
          >
            Lời chúc
          </Button>
        )}
        <Button
          onClick={handleSave}
          disabled={isSubmitting || isPublishing}
          icon={<SaveOutlined />}
          className="!h-9 !rounded-xl !border-0 !bg-gradient-to-r !from-emerald-500 !to-green-500 !px-4 !font-semibold !text-white !shadow-[0_8px_16px_rgba(16,185,129,0.28)] hover:!from-emerald-600 hover:!to-green-600"
        >
          {isSubmitting || isPublishing
            ? "Đang lưu..."
            : createMode
              ? (isTemplate ? "Lưu mẫu" : "Lưu thiệp")
              : "Lưu thay đổi"}
        </Button>
        {!createMode && templateStatus === "published" && (
          <Button
            onClick={handleMoveToDraft}
            disabled={isSubmitting || isPublishing}
            icon={<RollbackOutlined />}
            className="!h-9 !rounded-xl !border-gray-200 !bg-white !px-4 !font-semibold !text-gray-700 hover:!bg-gray-50"
          >
            {isSubmitting || isPublishing ? "Đang xử lý..." : "Chuyển về nháp"}
          </Button>
        )}
        {templateStatus !== "published" && (
          <Button
            onClick={handlePublish}
            disabled={isSubmitting || isPublishing}
            icon={<SendOutlined />}
            className="!h-9 !rounded-xl !border-0 !bg-gradient-to-r !from-blue-500 !to-indigo-500 !px-4 !font-semibold !text-white !shadow-[0_8px_16px_rgba(59,130,246,0.26)] hover:!from-blue-600 hover:!to-indigo-600"
          >
            {isSubmitting || isPublishing ? "Đang xuất bản..." : "Xuất bản"}
          </Button>
        )}
      </Space>
    </header>
  );
}
