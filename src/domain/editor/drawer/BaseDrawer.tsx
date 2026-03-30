"use client";

import { ReactNode } from "react";

interface BaseDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function BaseDrawer({
  isOpen,
  onClose,
  title,
  children,
}: BaseDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="w-[380px] bg-white border-l border-gray-200 flex flex-col overflow-hidden h-full">
      {/* Header */}
      {/* <div className="p-4 border-b border-gray-200 flex items-center justify-between shrink-0">
        <h2 className="text-base font-bold text-gray-900">{title}</h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors h-[32px] w-[32px] flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>
      </div> */}

      {/* Content */}
      <div className="flex flex-1 min-h-0 flex-col overflow-hidden">
        <div className="flex-1 min-h-0">
          {children}
        </div>
      </div>
    </div>
  );
}
