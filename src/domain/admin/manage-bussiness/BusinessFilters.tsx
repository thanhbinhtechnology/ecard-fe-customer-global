'use client';

import { Button, Input, Select, Space } from 'antd';
import { SearchOutlined, PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import { BusinessFiltersValue } from '@/domain/admin/manage-bussiness/types';

interface BusinessFiltersProps {
  value: BusinessFiltersValue;
  onChange: (next: BusinessFiltersValue) => void;
  onCreateNew: () => void;
  onRefresh: () => void;
}

export default function BusinessFilters({
  value,
  onChange,
  onCreateNew,
  onRefresh,
}: BusinessFiltersProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Space size={10} wrap>
          <Input
            allowClear
            value={value.search}
            onChange={(e) => onChange({ ...value, search: e.target.value })}
            prefix={<SearchOutlined style={{ color: '#94a3b8' }} />}
            placeholder="Tìm theo tên công ty hoặc email"
            className="w-full lg:w-[320px]"
          />

          <Input
            allowClear
            value={value.taxCode}
            onChange={(e) => onChange({ ...value, taxCode: e.target.value })}
            placeholder="Lọc theo mã số thuế"
            className="w-full lg:w-[200px]"
          />

          <Select
            value={value.status}
            onChange={(status) => onChange({ ...value, status })}
            options={[
              { label: 'Tất cả trạng thái', value: 'all' },
              { label: 'Đang hoạt động', value: 'active' },
              { label: 'Đã vô hiệu hóa', value: 'inactive' },
            ]}
            className="w-full lg:w-[180px]"
          />
        </Space>

        <Space size={10}>
          <Button icon={<ReloadOutlined />} onClick={onRefresh}>
            Làm mới
          </Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={onCreateNew}>
            Tạo doanh nghiệp
          </Button>
        </Space>
      </div>
    </div>
  );
}
