'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, message, Typography } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import Sidebar from '@/components/layout/Sidebar';
import StudioHeader from '@/components/layout/StudioHeader';
import CreateBusinessForm, { CreateBusinessFormValues } from '@/domain/admin/manage-bussiness/CreateBusinessForm';
import { BusinessManagementService } from '@/lib/api/services/BusinessManagementService';
import { useAppSelector } from '@/hooks/useRedux';

export default function CreateBusinessPage() {
  const router = useRouter();
  const { user } = useAppSelector((state) => state.auth);
  const isAdmin = user?.role?.toUpperCase() === 'ADMIN';

  const [messageApi, contextHolder] = message.useMessage();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && !isAdmin) {
      router.replace('/studio/templates');
    }
  }, [isAdmin, router, user]);

  const handleCreateBusiness = async (values: CreateBusinessFormValues) => {
    try {
      setLoading(true);
      await BusinessManagementService.businessesControllerCreate({ requestBody: values as any });
      messageApi.success('Tạo doanh nghiệp thành công');
      router.push('/studio/admin/manage-business');
    } catch (err) {
      console.error(err);
      messageApi.error('Không thể tạo doanh nghiệp. Vui lòng kiểm tra lại thông tin.');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-background-light overflow-hidden">
      {contextHolder}
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <StudioHeader title="Tạo doanh nghiệp" />
        <div className="max-w-6xl mx-auto p-4 lg:p-6 space-y-4">
          <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/studio/admin/manage-business')}>
            Quay lại danh sách
          </Button>

          <div>
            <Typography.Title level={3} style={{ margin: 0 }}>
              Tạo doanh nghiệp mới
            </Typography.Title>
            <Typography.Paragraph type="secondary" style={{ marginTop: 6, marginBottom: 0 }}>
              Thiết lập thông tin doanh nghiệp và tài khoản đăng nhập ban đầu.
            </Typography.Paragraph>
          </div>

          <CreateBusinessForm
            loading={loading}
            onSubmit={handleCreateBusiness}
            onCancel={() => router.push('/studio/admin/manage-business')}
          />
        </div>
      </main>
    </div>
  );
}
