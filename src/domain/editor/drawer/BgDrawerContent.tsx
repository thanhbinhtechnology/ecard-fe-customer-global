"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ColorPicker, Radio } from "antd";
import type { RootState } from "@/stores/store";
import { updateBackground } from "@/stores/editorSlice";
import type { IBackgroundConfig } from "@/types/template.interface";
import Image from "next/image";
import { ETemplateBackgroundType } from "@/enums/template.enum";

// Extended pastel color palette - ~30 colors
const PASTEL_COLORS = {
  Đỏ: ["#FFB3BA", "#FF8A8F", "#FF6B7A", "#83040d"],
  Cam: ["#FFCBA4", "#FFB88C", "#FFA500", "#FF8C42"],
  Vàng: ["#FFFACD", "#FFEB99", "#FFD966", "#FFCC00"],
  "Xanh lá": ["#BAFFC9", "#8FE5B5", "#6FD98D", "#50C878"],
  "Xanh da": ["#A0E4FF", "#7DDCFF", "#5EBFFF", "#00B4D8"],
  "Xanh dương": ["#87CEEB", "#6DB3DC", "#5599CD", "#4080BE"],
  Tím: ["#E4B5F7", "#D8A5F0", "#CC88FF", "#BB66FF"],
  Hồng: ["#FFB3E6", "#FF99DD", "#FF88D1", "#FF77CC"],
  Be: ["#F5DEB3", "#EDD5B1", "#E8C8A0", "#D4A574"],
  "Trung tính": ["#F5F5F5", "#E8E8E8", "#D3D3D3", "#BEBEBE"],
};

// Sample images
const SAMPLE_IMAGES = [
  {
    id: "no-image",
    name: "Không chọn hình ảnh",
    url: "",
  },
  {
    id: "img-1",
    name: "Hình ảnh 1",
    url: "https://images.unsplash.com/photo-1606011346156-e03cedf5f700?w=400&h=300&fit=crop",
  },
  {
    id: "img-2",
    name: "Hình ảnh 2",
    url: "https://images.unsplash.com/photo-1606011346156-e03cedf5f700?w=400&h=300&fit=crop&hue=pink",
  },
  {
    id: "img-3",
    name: "Hình ảnh 3",
    url: "https://images.unsplash.com/photo-1606011346156-e03cedf5f700?w=400&h=300&fit=crop&hue=blue",
  },
  {
    id: "img-4",
    name: "Hình ảnh 4",
    url: "https://images.unsplash.com/photo-1606011346156-e03cedf5f700?w=400&h=300&fit=crop&hue=green",
  },
];

function ColorPickerTab() {
  const dispatch = useDispatch();
  const background = useSelector((state: RootState) => state.editor.background);
  const [customColor, setCustomColor] = useState<string>(
    background.type === ETemplateBackgroundType.COLOR && background.value
      ? background.value
      : ""
  );

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const color = e.target.value;
    setCustomColor(color);
    const newBackground: IBackgroundConfig = {
      type: ETemplateBackgroundType.COLOR,
      value: color,
    };
    dispatch(updateBackground(newBackground));
  };

  const handlePresetColor = (color: string) => {
    if (color === "") {
      setCustomColor("");
      const newBackground: IBackgroundConfig = {
        type: ETemplateBackgroundType.COLOR,
        value: "",
      };
      dispatch(updateBackground(newBackground));
    } else {
      setCustomColor(color);
      const newBackground: IBackgroundConfig = {
        type: ETemplateBackgroundType.COLOR,
        value: color,
      };
      dispatch(updateBackground(newBackground));
    }
  };

  return (
    <div className="p-4 space-y-4">
      {/* Color Picker */}
      <div className="flex items-center gap-3">
        <ColorPicker
          defaultValue="#ffffff"
          value={customColor}
          onChange={(color) =>
            handleColorChange({
              target: { value: color.toHexString() },
            } as React.ChangeEvent<HTMLInputElement>)
          }
          size="large"
          showText
        />
      </div>

      {/* No Color Option */}
      <div>
        <p className="text-xs font-semibold text-gray-600 mb-2">Khác</p>
        <div className="grid grid-cols-5 gap-2">
          <button
            onClick={() => handlePresetColor("")}
            className={`flex flex-col items-center gap-1 p-1 rounded transition-all ${
              background.type === ETemplateBackgroundType.COLOR &&
              background.value === ""
                ? "ring-2 ring-blue-500 ring-offset-1"
                : ""
            }`}
          >
            <div className="w-10 h-10 rounded border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50">
              <span className="text-xs text-gray-400">×</span>
            </div>
            <span className="text-xs text-gray-500">Không màu</span>
          </button>

          <button
            onClick={() => handlePresetColor("#ffffff")}
            className={`flex flex-col items-center gap-1 p-1 rounded transition-all ${
              background.type === ETemplateBackgroundType.COLOR &&
              background.value === "#ffffff"
                ? "ring-2 ring-blue-500 ring-offset-1"
                : ""
            }`}
          >
            <div className="w-10 h-10 rounded border-2 border-dashed border-gray-300 flex items-center justify-center bg-white">
              {/* <span className="text-xs text-gray-400">×</span> */}
            </div>
            <span className="text-xs text-gray-500">Trắng</span>
          </button>
        </div>
      </div>

      {/* Preset Colors */}
      <div className="space-y-3">
        {Object.entries(PASTEL_COLORS).map(([groupName, colors]) => (
          <div key={groupName}>
            <p className="text-xs font-semibold text-gray-600 mb-2">
              {groupName}
            </p>
            <div className="grid grid-cols-5 gap-2">
              {colors.map((color, index) => {
                const isSelected =
                  background.type === "color" && background.value === color;

                return (
                  <button
                    key={`${groupName}-${index}`}
                    onClick={() => handlePresetColor(color)}
                    className={`flex flex-col items-center gap-1 p-1 rounded transition-all ${
                      isSelected ? "ring-2 ring-blue-500 ring-offset-1" : ""
                    }`}
                  >
                    <div
                      className="w-10 h-10 rounded border border-gray-200 shadow-sm"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-xs text-gray-500 font-mono">
                      {color.substring(1)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ImageSelectorTab() {
  const dispatch = useDispatch();
  const background = useSelector((state: RootState) => state.editor.background);

  const handleImageSelect = (imageUrl: string) => {
    if (imageUrl === "") {
      const newBackground: IBackgroundConfig = {
        type: ETemplateBackgroundType.IMAGE,
        value: null,
      };
      dispatch(updateBackground(newBackground));
    } else {
      const newBackground: IBackgroundConfig = {
        type: ETemplateBackgroundType.IMAGE,
        value: imageUrl,
      };
      dispatch(updateBackground(newBackground));
    }
  };

  return (
    <div className="p-4">
      <div className="grid grid-cols-2 gap-3">
        {SAMPLE_IMAGES.map((image) => {
          const isSelected =
            background.type === "image" && background.value === image.url;
          const isNoImage = image.url === "";

          return (
            <button
              key={image.id}
              onClick={() => handleImageSelect(image.url)}
              className={`flex flex-col items-center gap-2 p-2 rounded border-2 transition-all ${
                isSelected
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              {isNoImage ? (
                <div className="w-full h-24 rounded bg-gray-100 flex items-center justify-center border border-dashed border-gray-300">
                  <span className="text-xs text-gray-500">Không chọn</span>
                </div>
              ) : (
                <Image
                  src={image.url}
                  alt={image.name}
                  width={160}
                  height={96}
                  className="w-full h-24 rounded object-cover"
                />
              )}
              <span className="text-xs text-gray-600 text-center max-w-full truncate">
                {image.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function BgDrawerContent() {
  const dispatch = useDispatch();
  const background = useSelector((state: RootState) => state.editor.background);

  // Determine current tab based on background type from store
  const currentTab =
    background.type === ETemplateBackgroundType.IMAGE
      ? ETemplateBackgroundType.IMAGE
      : ETemplateBackgroundType.COLOR;

  return (
    <div className="h-[calc(100vh-132px)] flex flex-col">
      {/* Radio Selection */}
      <div className="border-b px-4 py-3">
        <Radio.Group
          value={currentTab}
          onChange={(e) => {
            const selectedTab = e.target.value;
            if (selectedTab === ETemplateBackgroundType.COLOR) {
              const newBackground: IBackgroundConfig = {
                type: ETemplateBackgroundType.COLOR,
                value: "#FFFFFF",
              };
              dispatch(updateBackground(newBackground));
            } else if (selectedTab === ETemplateBackgroundType.IMAGE) {
              const newBackground: IBackgroundConfig = {
                type: ETemplateBackgroundType.IMAGE,
                value: "",
              };
              dispatch(updateBackground(newBackground));
            }
          }}
          className="space-x-4"
        >
          <Radio value="color">Màu sắc</Radio>
          <Radio value="image">Hình ảnh</Radio>
        </Radio.Group>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {currentTab === "color" ? <ColorPickerTab /> : <ImageSelectorTab />}
      </div>
    </div>
  );
}
