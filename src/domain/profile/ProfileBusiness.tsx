'use client';

import { useState, useEffect } from 'react';
import { message, Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import BusinessProfileHeader from '@/domain/profile/BusinessProfileHeader';
import TemplatesGallery from '@/domain/profile/TemplatesGallery';
import { PublicApIsService } from '@/lib/api';

interface PageProps {
  slug: string;
}

interface BusinessInfo {
  id: string;
  slug?: string;
  companyName: string;
  email: string;
  phone?: string;
  address?: string;
  website?: string;
  description?: string;
  logo?: string;
}

export default function ProfileBusiness({ slug }: PageProps) {
  const [business, setBusiness] = useState<BusinessInfo | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch business info
  useEffect(() => {
    if (!slug) return;

    const fetchBusiness = async () => {
      try {
        setLoading(true);
        const response = await PublicApIsService.publicBusinessControllerFindBySlug({
          slug,
        });

        const data = response.data || response;
        setBusiness(data);
      } catch (error) {
        console.error('Failed to fetch business:', error);
        message.error('Không thể tải thông tin doanh nghiệp');
      } finally {
        setLoading(false);
      }
    };

    fetchBusiness();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} />
      </div>
    );
  }

  if (!business) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Không tìm thấy doanh nghiệp</h1>
          <p className="text-gray-600">Vui lòng kiểm tra lại đường dẫn</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      {/* <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-3 md:py-4">
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">
            Hồ sơ doanh nghiệp
          </h1>
        </div>
      </header> */}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 md:py-8 space-y-6 md:space-y-8">
        {/* Section 1: Business Info */}
        <BusinessProfileHeader business={business} />

        {/* Section 2: Services - Templates */}
        <TemplatesGallery businessId={business.id} />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12 md:mt-16 py-6 md:py-8">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          <p>© 2026 {business.companyName}. Tất cả quyền được bảo lưu.</p>
        </div>
      </footer>
    </div>
  );
}