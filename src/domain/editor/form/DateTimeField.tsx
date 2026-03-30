'use client';

import { DatePicker } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import type { FormFieldProps } from './types';

export function DateTimeField({ label, required, value, placeholder, onChange }: FormFieldProps<string>) {
  const parsed: Dayjs | null = value ? dayjs(value) : null;

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="text-xs font-medium text-gray-500">
          {label}{required && <span className="text-red-400 ml-0.5">*</span>}
        </label>
      )}
      <DatePicker
        showTime
        value={parsed}
        className="!w-full !rounded-xl"
        placeholder={placeholder}
        onChange={(date) => onChange(date ? date.format('YYYY-MM-DD HH:mm') : '')}
      />
    </div>
  );
}
