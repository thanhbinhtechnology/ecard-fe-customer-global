'use client';

import type { FormFieldProps } from './types';

export function TextAreaField({ label, required, value, placeholder, onChange }: FormFieldProps<string>) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="text-xs font-medium text-gray-500">
          {label}{required && <span className="text-red-400 ml-0.5">*</span>}
        </label>
      )}
      <textarea
        value={value ?? ''}
        placeholder={placeholder}
        rows={3}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-gray-400 focus:bg-white transition-colors placeholder:text-gray-400 resize-y min-h-[72px]"
      />
    </div>
  );
}
