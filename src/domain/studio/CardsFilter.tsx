'use client';

import { useMemo, useCallback, useEffect, useState } from 'react';
import { debounce } from 'lodash';

interface CardsFilterProps {
  search: string;
  status: 'all' | 'draft' | 'published';
  onSearchChange: (value: string) => void;
  onStatusChange: (value: 'all' | 'draft' | 'published') => void;
  onCreateNew: () => void;
}

const STATUS_TABS: { value: CardsFilterProps['status']; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'draft', label: 'Nháp' },
  { value: 'published', label: 'Đã xuất bản' },
];

export default function CardsFilter({
  search,
  status,
  onSearchChange,
  onStatusChange,
  onCreateNew,
}: CardsFilterProps) {
  const [searchInput, setSearchInput] = useState(search);

  const debouncedSearch = useMemo(
    () => debounce((value: string) => onSearchChange(value), 500),
    [onSearchChange]
  );

  useEffect(() => setSearchInput(search), [search]);
  useEffect(() => () => debouncedSearch.cancel(), [debouncedSearch]);

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchInput(e.target.value);
      debouncedSearch(e.target.value);
    },
    [debouncedSearch]
  );

  return (
    <div className="mb-6 space-y-4">
      {/* Title row */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">Thiệp của tôi</h1>
        <button
          onClick={onCreateNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 active:scale-[0.97] transition-all duration-150 shadow-sm"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Tạo thiệp mới
        </button>
      </div>

      {/* Filter row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Status tabs */}
        <div className="flex gap-1 p-1 bg-gray-100 rounded-xl w-fit">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => onStatusChange(tab.value)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${
                status === tab.value
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[18px]">search</span>
          <input
            type="text"
            placeholder="Tìm kiếm..."
            value={searchInput}
            onChange={handleSearchChange}
            className="w-full sm:w-56 pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-gray-400 focus:bg-white transition-colors placeholder:text-gray-400"
          />
        </div>
      </div>
    </div>
  );
}
