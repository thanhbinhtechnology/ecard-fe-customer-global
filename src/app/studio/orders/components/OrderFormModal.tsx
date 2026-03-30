'use client';

import { useEffect, useState } from 'react';
import { useApi } from '@/hooks/useApi';
import { CustomerBusinessService } from '@/lib/api/services/CustomerBusinessService';
import { OrdersService } from '@/lib/api/services/OrdersService';
import { CreateCustomerBusinessDto } from '@/lib/api/models/CreateCustomerBusinessDto';
import { CreateOrderDto } from '@/lib/api/models/CreateOrderDto';

interface OrderFormModalProps {
  order?: any;
  onClose: () => void;
  onSuccess: () => void;
}

type OrderStatus = 'draft' | 'confirmed' | 'completed' | 'cancelled';
type CustomerSource = 'facebook' | 'website' | 'walk_in' | 'referral' | 'other';

export default function OrderFormModal({ order, onClose, onSuccess }: OrderFormModalProps) {
  const isEdit = !!order;

  // Customer information
  const [customerSource, setCustomerSource] = useState<CustomerSource>('website');
  const [customerNote, setCustomerNote] = useState('');

  // Order information
  const [status, setStatus] = useState<OrderStatus>('draft');
  const [totalAmount, setTotalAmount] = useState(0);

  const [{ loading: creating }, createCustomerBusiness] = useApi(
    (data: CreateCustomerBusinessDto) =>
      CustomerBusinessService.customerBusinessControllerLinkCustomerToBusiness({
        requestBody: data,
      })
  );

  const [{ loading: savingOrder }, saveOrder] = useApi(
    async (data: CreateOrderDto) => {
      if (isEdit) {
        return OrdersService.orderControllerUpdateOrder({
          id: order.id,
          requestBody: data as any,
        });
      }
      return OrdersService.orderControllerCreateOrder({ requestBody: data });
    },
    {
      onSuccess: () => {
        onSuccess();
      },
    }
  );

  useEffect(() => {
    if (order) {
      setStatus(order.status || 'draft');
      setTotalAmount(order.totalAmount || 0);
    }
  }, [order]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // If creating new order, create customer-business relationship first
      if (!isEdit) {
        const customerBsResponse = await createCustomerBusiness({
          source: customerSource,
          note: customerNote,
        });

        if (!customerBsResponse?.data?.id) {
          alert('Không thể tạo quan hệ khách hàng');
          return;
        }

        const customerBsId = customerBsResponse.data.id;

        // Create or update order
        await saveOrder({
          customerBsId,
          status,
          totalAmount,
          services: [], // Empty services list for now
        });
      } else {
        // Update existing order
        await saveOrder({
          customerBsId: order.id,
          status,
          totalAmount,
          services: [], // Empty services list for now
        });
      }
    } catch (error) {
      console.error('Error saving order:', error);
      alert('Có lỗi xảy ra khi lưu đơn hàng');
    }
  };

  const loading = creating || savingOrder;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">
            {isEdit ? 'Cập nhật đơn hàng' : 'Tạo đơn hàng mới'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {/* Customer Information */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
              Thông tin khách hàng
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ID Khách hàng <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                  disabled
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-gray-100 cursor-not-allowed"
                  placeholder="UUID tự động"
                />
              </div> */}

              {!isEdit && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nguồn khách hàng
                    </label>
                    <select
                      value={customerSource}
                      onChange={(e) => setCustomerSource(e.target.value as CustomerSource)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="website">Website</option>
                      <option value="facebook">Facebook</option>
                      <option value="walk_in">Khách đến trực tiếp</option>
                      <option value="referral">Giới thiệu</option>
                      <option value="other">Khác</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Ghi chú khách hàng
                    </label>
                    <textarea
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      placeholder="Ghi chú về khách hàng..."
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Order Information */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
              Thông tin đơn hàng
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Trạng thái <span className="text-red-500">*</span>
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as OrderStatus)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="draft">Nháp</option>
                  <option value="confirmed">Đã xác nhận</option>
                  <option value="completed">Hoàn thành</option>
                  <option value="cancelled">Đã hủy</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tổng tiền (₫)
                </label>
                <input
                  type="number"
                  value={totalAmount}
                  onChange={(e) => setTotalAmount(Number(e.target.value))}
                  min="0"
                  step="1000"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Tổng tiền sẽ tính từ dịch vụ"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Để trống để tự động tính từ dịch vụ
                </p>
              </div>
            </div>
          </div>

          {/* Services Section (Empty for now) */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
              Dịch vụ
            </h3>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center text-gray-500">
              <p>Danh sách dịch vụ (chức năng đang phát triển)</p>
              <p className="text-sm mt-2">
                Tổng tiền sẽ được tính tự động khi thêm dịch vụ
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Đang lưu...' : isEdit ? 'Cập nhật' : 'Tạo đơn hàng'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
