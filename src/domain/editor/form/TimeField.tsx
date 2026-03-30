'use client';

import { TimePicker } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import type { FormFieldProps } from './types';

export function TimeField({ label, required, value, placeholder, onChange }: FormFieldProps<string>) {
  const parsed: Dayjs | null = value ? dayjs(value, 'HH:mm') : null;

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="text-xs font-medium text-gray-500">
          {label}{required && <span className="text-red-400 ml-0.5">*</span>}
        </label>
      )}
      <TimePicker
        value={parsed}
        format="HH:mm"
        className="!w-full !rounded-xl"
        placeholder={placeholder}
        onChange={(time) => onChange(time ? time.format('HH:mm') : '')}
      />
    </div>
  );
}
