import { axiosInstance } from '@/api/axios';

/** Kiểm tra slug còn dùng được (BE, có loại trừ thiệp đang sửa). */
export const checkCustomerCardSlugAvailability = async (params: {
  slug: string;
  excludeCardId?: string;
}): Promise<{ available: boolean }> => {
  const response = await axiosInstance.get('/api/v1/customer-cards/slug-availability', {
    params: {
      slug: params.slug,
      ...(params.excludeCardId ? { excludeCardId: params.excludeCardId } : {}),
    },
  });
  const wrapped = response.data as { data?: { available?: boolean } };
  const inner = wrapped?.data ?? wrapped;
  return { available: Boolean((inner as { available?: boolean })?.available) };
};
