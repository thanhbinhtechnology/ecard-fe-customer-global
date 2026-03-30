'use client';

import { ColorPicker } from 'antd';
import type { FormFieldProps } from './types';

export function ColorField({ label, required, value, onChange }: FormFieldProps<string>) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="text-xs font-medium text-gray-500">
          {label}{required && <span className="text-red-400 ml-0.5">*</span>}
        </label>
      )}
      <div className="flex items-center gap-2">
        <ColorPicker
          value={value}
          onChange={(color) => onChange(color.toHexString())}
          size="small"
          showText
        />
      </div>
    </div>
  );
}
