"use client";

import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/stores/store";
import {
  moveComponentUp,
  moveComponentDown,
  deleteComponent,
  duplicateComponent,
  selectComponent,
} from "@/stores/editorSlice";

type ComponentActionsProps = {
  componentId: string;
  isFirst: boolean;
  isLast: boolean;
};

export function ComponentActions({
  componentId,
  isFirst,
  isLast,
}: ComponentActionsProps) {
  const dispatch = useDispatch<AppDispatch>();

  const handleMoveUp = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(moveComponentUp(componentId));
  };

  const handleMoveDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(moveComponentDown(componentId));
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(deleteComponent(componentId));
  };

  const handleDuplicate = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(duplicateComponent(componentId));
  };

  return (
    <div className="absolute z-[20000] top-2 right-2 flex gap-1 bg-white rounded-lg shadow-lg p-1 border border-gray-200">
      {/* Move Up */}
      <button
        onClick={handleMoveUp}
        disabled={isFirst}
        className={`p-2 rounded hover:bg-gray-100 transition-colors ${
          isFirst ? "opacity-30 cursor-not-allowed" : ""
        }`}
        title="Move Up"
      >
        <span className="material-symbols-outlined text-lg">arrow_upward</span>
      </button>

      {/* Move Down */}
      <button
        onClick={handleMoveDown}
        disabled={isLast}
        className={`p-2 rounded hover:bg-gray-100 transition-colors ${
          isLast ? "opacity-30 cursor-not-allowed" : ""
        }`}
        title="Move Down"
      >
        <span className="material-symbols-outlined text-lg">arrow_downward</span>
      </button>

      {/* Duplicate */}
      <button
        onClick={handleDuplicate}
        className="p-2 rounded hover:bg-gray-100 transition-colors"
        title="Duplicate"
      >
        <span className="material-symbols-outlined text-lg">content_copy</span>
      </button>

      {/* Delete */}
      <button
        onClick={handleDelete}
        className="p-2 rounded hover:bg-red-50 text-red-600 transition-colors"
        title="Delete"
      >
        <span className="material-symbols-outlined text-lg">delete</span>
      </button>
    </div>
  );
}
