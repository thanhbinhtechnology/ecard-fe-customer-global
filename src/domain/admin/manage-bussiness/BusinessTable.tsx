'use client';

import { Button, Popconfirm, Space, Switch, Table, Tag, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { BusinessItem } from '@/domain/admin/manage-bussiness/types';

interface BusinessTableProps {
  loading: boolean;
  data: BusinessItem[];
  page: number;
  limit: number;
  total: number;
  onPageChange: (nextPage: number, nextLimit: number) => void;
  onViewDetail: (item: BusinessItem) => void;
  onEdit: (item: BusinessItem) => void;
  onToggleStatus: (item: BusinessItem) => Promise<void>;
  onDelete: (item: BusinessItem) => Promise<void>;
}

export default function BusinessTable({
  loading,
  data,
  page,
  limit,
  total,
  onPageChange,
  onViewDetail,
  onEdit,
  onToggleStatus,
  onDelete,
}: BusinessTableProps) {
  const columns: ColumnsType<BusinessItem> = [
    {
      title: 'Doanh nghiệp',
      dataIndex: 'companyName',
      key: 'companyName',
      render: (_, record) => (
        <div>
          <div className="font-semibold text-slate-900">{record.companyName || '-'}</div>
          <div className="text-xs text-slate-500 mt-0.5">{record.email || '-'}</div>
        </div>
      ),
    },
    {
      title: 'Liên hệ',
      key: 'contact',
      render: (_, record) => (
        <div>
          <div className="text-sm text-slate-700">{record.contactPersonName || '-'}</div>
          <div className="text-xs text-slate-500">{record.contactPersonPhone || '-'}</div>
        </div>
      ),
    },
    {
      title: 'MST',
      dataIndex: 'taxCode',
      key: 'taxCode',
      render: (value) => <span className="text-sm text-slate-700">{value || '-'}</span>,
    },
    {
      title: 'Trạng thái',
      key: 'isActive',
      width: 170,
      render: (_, record) => (
        <Space>
          <Switch checked={Boolean(record.isActive)} onChange={() => onToggleStatus(record)} />
          <Tag color={record.isActive ? 'success' : 'default'}>
            {record.isActive ? 'Hoạt động' : 'Tạm khóa'}
          </Tag>
        </Space>
      ),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 170,
      render: (_, record) => (
        <Space>
          <Tooltip title="Xem chi tiết">
            <Button shape="circle" icon={<EyeOutlined />} onClick={() => onViewDetail(record)} />
          </Tooltip>
          <Tooltip title="Cập nhật">
            <Button shape="circle" icon={<EditOutlined />} onClick={() => onEdit(record)} />
          </Tooltip>
          <Popconfirm
            title="Xóa doanh nghiệp"
            description="Bạn chắc chắn muốn xóa doanh nghiệp này?"
            okText="Xóa"
            cancelText="Hủy"
            okButtonProps={{ danger: true }}
            onConfirm={() => onDelete(record)}
          >
            <Tooltip title="Xóa">
              <Button danger shape="circle" icon={<DeleteOutlined />} />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Table<BusinessItem>
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={data}
      pagination={{
        current: page,
        pageSize: limit,
        total,
        showSizeChanger: true,
        pageSizeOptions: [10, 20, 50],
        onChange: onPageChange,
        onShowSizeChange: onPageChange,
        showTotal: (count) => `Tổng ${count} doanh nghiệp`,
      }}
    />
  );
}
