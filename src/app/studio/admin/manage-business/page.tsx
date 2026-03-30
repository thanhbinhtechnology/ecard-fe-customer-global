'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, Empty, message, Typography } from 'antd';
import Sidebar from '@/components/layout/Sidebar';
import StudioHeader from '@/components/layout/StudioHeader';
import { useAppSelector } from '@/hooks/useRedux';
import BusinessFilters from '@/domain/admin/manage-bussiness/BusinessFilters';
import BusinessTable from '@/domain/admin/manage-bussiness/BusinessTable';
import BusinessDetailDrawer from '@/domain/admin/manage-bussiness/BusinessDetailDrawer';
import UpdateBusinessModal from '@/domain/admin/manage-bussiness/UpdateBusinessModal';
import { BusinessFiltersValue, BusinessItem } from '@/domain/admin/manage-bussiness/types';
import { UpdateBusinessDto } from '@/lib/api/models/UpdateBusinessDto';
import { BusinessManagementService } from '@/lib/api/services/BusinessManagementService';

const INITIAL_FILTERS: BusinessFiltersValue = {
  search: '',
  taxCode: '',
  status: 'all',
};

const normalizeBusiness = (item: any): BusinessItem => ({
  id: String(item?.id ?? ''),
  companyName: String(item?.companyName ?? item?.name ?? '-'),
  email: String(item?.email ?? item?.account?.email ?? '-'),
  slug: item?.slug ?? undefined,
  businessCode: item?.businessCode ?? undefined,
  taxCode: item?.taxCode ?? undefined,
  phone: item?.phone ?? undefined,
  website: item?.website ?? undefined,
  address: item?.address ?? undefined,
  contactPersonName: item?.contactPersonName ?? undefined,
  contactPersonPhone: item?.contactPersonPhone ?? undefined,
  contactPersonEmail: item?.contactPersonEmail ?? undefined,
  isActive: Boolean(item?.isActive),
  createdAt: item?.createdAt ?? undefined,
});

export default function ManageBusinessPage() {
  const router = useRouter();
  const { user } = useAppSelector((state) => state.auth);
  const isAdmin = user?.role?.toUpperCase() === 'ADMIN';

  const [messageApi, contextHolder] = message.useMessage();
  const [filters, setFilters] = useState<BusinessFiltersValue>(INITIAL_FILTERS);
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<BusinessItem[]>([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);

  const [selectedBusiness, setSelectedBusiness] = useState<BusinessItem | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerLoading, setDrawerLoading] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editLoading, setEditLoading] = useState(false);

  const loadBusinesses = async (nextPage = page, nextLimit = limit) => {
    if (!isAdmin) {
      return;
    }

    try {
      setLoading(true);
      const response = await BusinessManagementService.businessesControllerFindAll({
        page: nextPage,
        limit: nextLimit,
        search: filters.search || undefined,
        taxCode: filters.taxCode || undefined,
        isActive:
          filters.status === 'all'
            ? undefined
            : filters.status === 'active',
      });

      const root = response?.data ?? response ?? {};
      const rawItems = Array.isArray(root?.items) ? root.items : [];
      const normalized = rawItems.map(normalizeBusiness);
      const count = Number(root?.total ?? root?.meta?.total ?? normalized.length);

      setItems(normalized);
      setTotal(Number.isFinite(count) ? count : normalized.length);
      setPage(nextPage);
      setLimit(nextLimit);
    } catch (err) {
      console.error(err);
      messageApi.error('Không thể tải danh sách doanh nghiệp');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAdmin) {
      return;
    }
    loadBusinesses(1, limit);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, filters.search, filters.taxCode, filters.status]);

  useEffect(() => {
    if (user && !isAdmin) {
      router.replace('/studio/templates');
    }
  }, [isAdmin, router, user]);

  const emptyState = useMemo(
    () => (
      <Empty
        description="Chưa có doanh nghiệp nào"
        image={Empty.PRESENTED_IMAGE_SIMPLE}
      />
    ),
    []
  );

  const handleViewDetail = async (item: BusinessItem) => {
    setDrawerOpen(true);
    setDrawerLoading(true);

    try {
      const response = await BusinessManagementService.businessesControllerFindOne({ id: item.id });
      const root = response?.data ?? response ?? {};
      const normalized = normalizeBusiness(root);
      setSelectedBusiness(normalized);
    } catch (err) {
      console.error(err);
      messageApi.error('Không thể tải chi tiết doanh nghiệp');
      setSelectedBusiness(item);
    } finally {
      setDrawerLoading(false);
    }
  };

  const handleToggleStatus = async (item: BusinessItem) => {
    try {
      await BusinessManagementService.businessesControllerToggleStatus({ id: item.id });
      messageApi.success(
        item.isActive ? 'Đã tạm khóa doanh nghiệp' : 'Đã kích hoạt doanh nghiệp'
      );
      await loadBusinesses(page, limit);
    } catch (err) {
      console.error(err);
      messageApi.error('Không thể cập nhật trạng thái doanh nghiệp');
    }
  };

  const handleDelete = async (item: BusinessItem) => {
    try {
      await BusinessManagementService.businessesControllerRemove({ id: item.id });
      messageApi.success('Xóa doanh nghiệp thành công');
      await loadBusinesses(page, limit);
    } catch (err) {
      console.error(err);
      messageApi.error('Không thể xóa doanh nghiệp');
    }
  };

  const handleOpenEdit = async (item: BusinessItem) => {
    setEditOpen(true);
    setEditLoading(true);

    try {
      const response = await BusinessManagementService.businessesControllerFindOne({ id: item.id });
      const root = response?.data ?? response ?? {};
      setSelectedBusiness(normalizeBusiness(root));
    } catch (err) {
      console.error(err);
      setSelectedBusiness(item);
      messageApi.error('Không thể tải đầy đủ thông tin. Bạn có thể chỉnh sửa dữ liệu hiện có.');
    } finally {
      setEditLoading(false);
    }
  };

  const handleUpdateBusiness = async (values: UpdateBusinessDto & { slug?: string }) => {
    if (!selectedBusiness?.id) {
      return;
    }

    try {
      setEditLoading(true);
      await BusinessManagementService.businessesControllerUpdate({
        id: selectedBusiness.id,
        requestBody: values,
      });
      messageApi.success('Cập nhật thông tin doanh nghiệp thành công');
      setEditOpen(false);
      await loadBusinesses(page, limit);
    } catch (err) {
      console.error(err);
      messageApi.error('Không thể cập nhật doanh nghiệp. Vui lòng kiểm tra lại thông tin.');
      throw err;
    } finally {
      setEditLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-background-light overflow-hidden">
      {contextHolder}
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <StudioHeader title="Quản lý doanh nghiệp" />
        <div className="max-w-7xl mx-auto p-4 lg:p-6 space-y-4">
          <div>
            <Typography.Title level={3} style={{ margin: 0 }}>
              Quản lý doanh nghiệp
            </Typography.Title>
            <Typography.Paragraph type="secondary" style={{ marginTop: 6, marginBottom: 0 }}>
              Quản trị danh sách doanh nghiệp, trạng thái hoạt động và thông tin liên hệ tập trung.
            </Typography.Paragraph>
          </div>

          <BusinessFilters
            value={filters}
            onChange={setFilters}
            onRefresh={() => loadBusinesses(page, limit)}
            onCreateNew={() => router.push('/studio/admin/manage-business/new')}
          />

          <Card bordered={false} className="shadow-sm" styles={{ body: { padding: 0 } }}>
            {items.length === 0 && !loading ? (
              <div className="p-8">{emptyState}</div>
            ) : (
              <BusinessTable
                loading={loading}
                data={items}
                page={page}
                limit={limit}
                total={total}
                onPageChange={(nextPage, nextLimit) => {
                  loadBusinesses(nextPage, nextLimit);
                }}
                onViewDetail={handleViewDetail}
                onEdit={handleOpenEdit}
                onToggleStatus={handleToggleStatus}
                onDelete={handleDelete}
              />
            )}
          </Card>
        </div>
      </main>

      <BusinessDetailDrawer
        open={drawerOpen}
        loading={drawerLoading}
        data={selectedBusiness}
        onClose={() => setDrawerOpen(false)}
      />

      <UpdateBusinessModal
        open={editOpen}
        loading={editLoading}
        data={selectedBusiness}
        onCancel={() => setEditOpen(false)}
        onSubmit={handleUpdateBusiness}
      />
    </div>
  );
}
