import { axiosInstance } from '@/api/axios';

export interface IShareMetaPayload {
  slug: string;
  title: string;
  description?: string;
  image?: string;
  canonicalUrl?: string;
  redirectUrl?: string;
  businessId?: string;
}

export interface IShareMetaRecord extends IShareMetaPayload {
  id?: string;
  createdAt?: string;
  updatedAt?: string;
}

const normalizeResponse = <T>(response: any): T => {
  return (response?.data?.data ?? response?.data ?? response) as T;
};

export const getShareMetaBySlug = async (slug: string): Promise<IShareMetaRecord> => {
  const response = await axiosInstance.get(`/api/v1/share-meta/${encodeURIComponent(slug)}`);
  return normalizeResponse<IShareMetaRecord>(response);
};

export const createShareMeta = async (payload: IShareMetaPayload): Promise<IShareMetaRecord> => {
  const response = await axiosInstance.post('/api/v1/share-meta', payload);
  return normalizeResponse<IShareMetaRecord>(response);
};

export const updateShareMetaBySlug = async (
  slug: string,
  payload: Partial<IShareMetaPayload>
): Promise<IShareMetaRecord> => {
  const response = await axiosInstance.patch(`/api/v1/share-meta/${encodeURIComponent(slug)}`, payload);
  return normalizeResponse<IShareMetaRecord>(response);
};
