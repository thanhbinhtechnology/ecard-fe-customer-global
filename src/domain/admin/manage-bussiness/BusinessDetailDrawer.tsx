'use client';

import { Descriptions, Drawer, Skeleton, Tag, Typography } from 'antd';
import { BusinessItem } from '@/domain/admin/manage-bussiness/types';

interface BusinessDetailDrawerProps {
  open: boolean;
  loading: boolean;
  data: BusinessItem | null;
  onClose: () => void;
}

const toDash = (value?: string | null) => (value && String(value).trim() ? value : '-');

export default function BusinessDetailDrawer({
  open,
  loading,
  data,
  onClose,
}: BusinessDetailDrawerProps) {
  return (
    <Drawer
      title="Chi tiết doanh nghiệp"
      open={open}
      onClose={onClose}
      width={560}
      destroyOnClose
    >
      <Typography.Title level={5} style={{ marginTop: 0, marginBottom: 4 }}>
        {toDash(data?.companyName)}
      </Typography.Title>

      <Typography.Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
        {toDash(data?.email)}
      </Typography.Text>

      <Skeleton active loading={loading} paragraph={{ rows: 8 }}>
        <Descriptions
          bordered
          size="small"
          column={1}
          labelStyle={{ width: 180 }}
        >
          <Descriptions.Item label="Trạng thái">
            <Tag color={data?.isActive ? 'success' : 'default'}>
              {data?.isActive ? 'Đang hoạt động' : 'Tạm khóa'}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="Mã doanh nghiệp">{toDash(data?.businessCode)}</Descriptions.Item>
          <Descriptions.Item label="Mã số thuế">{toDash(data?.taxCode)}</Descriptions.Item>
          <Descriptions.Item label="Điện thoại">{toDash(data?.phone)}</Descriptions.Item>
          <Descriptions.Item label="Website">{toDash(data?.website)}</Descriptions.Item>
          <Descriptions.Item label="Địa chỉ">{toDash(data?.address)}</Descriptions.Item>
          <Descriptions.Item label="Người liên hệ">{toDash(data?.contactPersonName)}</Descriptions.Item>
          <Descriptions.Item label="SĐT liên hệ">{toDash(data?.contactPersonPhone)}</Descriptions.Item>
          <Descriptions.Item label="Email liên hệ">{toDash(data?.contactPersonEmail)}</Descriptions.Item>
        </Descriptions>
      </Skeleton>
    </Drawer>
  );
}
