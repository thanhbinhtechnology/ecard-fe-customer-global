'use client';

import { useEffect, useState } from 'react';
import { useApi } from '@/hooks/useApi';
import { OrdersService } from '@/lib/api/services/OrdersService';

interface OrderDetailModalProps {
  orderId: string;
  onClose: () => void;
}

interface Service {
  id: string;
  templateId?: string;
  serviceType: string;
  name?: string;
  price?: number;
  quantity: number;
  total?: number;
  createdAt: string;
}

interface OrderDetail {
  id: string;
  customerBsId: string;
  status: string;
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
  customer?: {
    id: string;
    name: string;
    email?: string;
    phone?: string;
    gender?: string;
  };
  business?: {
    id: string;
    name: string;
  };
  customerBusiness?: {
    source?: string;
    note?: string;
  };
  services?: Service[];
}

export default function OrderDetailModal({ orderId, onClose }: OrderDetailModalProps) {
  const [order, setOrder] = useState<OrderDetail | null>(null);

  const [{ loading }, fetchOrderDetail] = useApi(
    () => OrdersService.orderControllerFindOneOrder({ id: orderId }),
    {
      onSuccess: (data) => {
        setOrder(data.data || data);
      },
    }
  );

  useEffect(() => {
    fetchOrderDetail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId]);

  const getStatusLabel = (status: string) => {
    const statusMap: Record<string, string> = {
      draft: 'Nháp',
      confirmed: 'Đã xác nhận',
      completed: 'Hoàn thành',
      cancelled: 'Đã hủy',
    };
    return statusMap[status] || status;
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { className: string }> = {
      draft: { className: 'bg-gray-100 text-gray-700' },
      confirmed: { className: 'bg-blue-100 text-blue-700' },
      completed: { className: 'bg-green-100 text-green-700' },
      cancelled: { className: 'bg-red-100 text-red-700' },
    };
    const config = statusConfig[status] || { className: 'bg-gray-100 text-gray-700' };
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${config.className}`}>
        {getStatusLabel(status)}
      </span>
    );
  };

  const getSourceLabel = (source?: string) => {
    const sourceMap: Record<string, string> = {
      facebook: 'Facebook',
      website: 'Website',
      walk_in: 'Khách đến trực tiếp',
      referral: 'Giới thiệu',
      other: 'Khác',
    };
    return source ? sourceMap[source] || source : 'N/A';
  };

  const getServiceTypeLabel = (type: string) => {
    const typeMap: Record<string, string> = {
      card_digital: 'Thiệp điện tử',
      card_print: 'Thiệp in',
      video_card: 'Thiệp video',
      custom: 'Tùy chỉnh',
    };
    return typeMap[type] || type;
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full p-8 text-center">
          <div className="text-gray-500">Đang tải...</div>
        </div>
      </div>
    );
  }

  if (!order) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-gray-900">
              Chi tiết đơn hàng #{order.id.slice(0, 8)}
            </h2>
            {getStatusBadge(order.status)}
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {/* Order Information */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
              Thông tin đơn hàng
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Mã đơn hàng</div>
                <div className="font-medium text-gray-900">#{order.id.slice(0, 8)}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Ngày tạo</div>
                <div className="font-medium text-gray-900">
                  {new Date(order.createdAt).toLocaleString('vi-VN')}
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Cập nhật lần cuối</div>
                <div className="font-medium text-gray-900">
                  {new Date(order.updatedAt).toLocaleString('vi-VN')}
                </div>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
              Thông tin khách hàng
            </h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-500 mb-1">Tên khách hàng</div>
                  <div className="font-medium text-gray-900">
                    {order.customer?.name || 'N/A'}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Email</div>
                  <div className="font-medium text-gray-900">
                    {order.customer?.email || 'N/A'}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Số điện thoại</div>
                  <div className="font-medium text-gray-900">
                    {order.customer?.phone || 'N/A'}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Nguồn khách hàng</div>
                  <div className="font-medium text-gray-900">
                    {getSourceLabel(order.customerBusiness?.source)}
                  </div>
                </div>
                {order.customerBusiness?.note && (
                  <div className="md:col-span-2">
                    <div className="text-sm text-gray-500 mb-1">Ghi chú</div>
                    <div className="font-medium text-gray-900">
                      {order.customerBusiness.note}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Services Information */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
              Dịch vụ
            </h3>
            {!order.services || order.services.length === 0 ? (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center text-gray-500">
                Chưa có dịch vụ nào
              </div>
            ) : (
              <div className="overflow-x-auto border border-gray-200 rounded-lg">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Loại dịch vụ
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Tên dịch vụ
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Template ID
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Đơn giá
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Số lượng
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Thành tiền
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {order.services.map((service, index) => (
                      <tr key={service.id || index} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {getServiceTypeLabel(service.serviceType)}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {service.name || '-'}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500 font-mono">
                          {service.templateId ? `#${service.templateId.slice(0, 8)}` : '-'}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">
                          {service.price?.toLocaleString('vi-VN') || '0'} ₫
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">
                          {service.quantity}
                        </td>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900 text-right">
                          {((service.price || 0) * service.quantity).toLocaleString('vi-VN')} ₫
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Total Amount */}
          <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
            <div className="flex justify-between items-center">
              <div className="text-lg font-semibold text-gray-900">Tổng cộng</div>
              <div className="text-2xl font-bold text-primary">
                {order.totalAmount?.toLocaleString('vi-VN') || '0'} ₫
              </div>
            </div>
          </div>

          {/* Close Button */}
          <div className="flex justify-end mt-6 pt-4 border-t border-gray-200">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
