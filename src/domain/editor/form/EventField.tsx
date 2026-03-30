'use client';

import { TimePicker } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import type { FormFieldProps } from './types';

export interface EventValue {
  icon?: string;
  title?: string;
  description?: string;
  startTime?: string;
  endTime?: string;
}

export function EventField({ label, required, value, onChange }: FormFieldProps<EventValue>) {
  const safeValue: EventValue = {
    icon: value?.icon ?? '',
    title: value?.title ?? '',
    description: value?.description ?? '',
    startTime: value?.startTime ?? '',
    endTime: value?.endTime ?? '',
  };

  const startTime: Dayjs | null = safeValue.startTime
    ? dayjs(safeValue.startTime, 'HH:mm')
    : null;
  const endTime: Dayjs | null = safeValue.endTime
    ? dayjs(safeValue.endTime, 'HH:mm')
    : null;

  const handleChange = (patch: Partial<EventValue>) => {
    onChange({ ...safeValue, ...patch });
  };

  const inputClass = "w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-gray-400 focus:bg-white transition-colors placeholder:text-gray-400";

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="text-xs font-medium text-gray-500">
          {label}{required && <span className="text-red-400 ml-0.5">*</span>}
        </label>
      )}

      <div className="space-y-2 p-3 bg-gray-50/50 border border-gray-100 rounded-xl">
        <input
          type="text"
          value={safeValue.title}
          placeholder="Tiêu đề"
          onChange={(e) => handleChange({ title: e.target.value })}
          className={inputClass}
        />
        <input
          type="text"
          value={safeValue.icon}
          placeholder="Biểu tượng (URL hoặc tên icon)"
          onChange={(e) => handleChange({ icon: e.target.value })}
          className={inputClass}
        />
        <textarea
          value={safeValue.description}
          placeholder="Mô tả"
          rows={2}
          onChange={(e) => handleChange({ description: e.target.value })}
          className={`${inputClass} resize-y min-h-[56px]`}
        />
        <div className="flex gap-2">
          <TimePicker
            value={startTime}
            format="HH:mm"
            className="!flex-1 !rounded-xl"
            placeholder="Bắt đầu"
            onChange={(time) => handleChange({ startTime: time ? time.format('HH:mm') : '' })}
          />
          <TimePicker
            value={endTime}
            format="HH:mm"
            className="!flex-1 !rounded-xl"
            placeholder="Kết thúc"
            onChange={(time) => handleChange({ endTime: time ? time.format('HH:mm') : '' })}
          />
        </div>
      </div>
    </div>
  );
}
