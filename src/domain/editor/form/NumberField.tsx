'use client';

import type { FormFieldProps } from './types';

export function NumberField({ label, required, value, placeholder, onChange }: FormFieldProps<number | undefined>) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="text-xs font-medium text-gray-500">
          {label}{required && <span className="text-red-400 ml-0.5">*</span>}
        </label>
      )}
      <input
        type="number"
        value={value ?? ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value === '' ? undefined : Number(e.target.value))}
        className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-gray-400 focus:bg-white transition-colors placeholder:text-gray-400"
      />
    </div>
  );
}
