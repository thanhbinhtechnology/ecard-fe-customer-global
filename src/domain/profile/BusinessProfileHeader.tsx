'use client';

import { PhoneOutlined, MailOutlined, EnvironmentOutlined, GlobalOutlined } from '@ant-design/icons';

interface BusinessInfo {
  id: string;
  companyName: string;
  email: string;
  phone?: string;
  address?: string;
  website?: string;
  description?: string;
  logo?: string;
}

interface BusinessProfileHeaderProps {
  business: BusinessInfo;
}

export default function BusinessProfileHeader({ business }: BusinessProfileHeaderProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Cover Image */}
      <div className="h-32 md:h-36 bg-gradient-to-r from-blue-500 to-purple-600" />
      
      {/* Profile Content */}
      <div className="px-4 md:px-8 pb-6 md:pb-8 py-4">
        {/* Logo and Company Name */}
        <div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-6 -mt-12 md:-mt-16">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl bg-white border-4 border-white shadow-lg overflow-hidden flex items-center justify-center">
            {business.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={business.logo} alt={business.companyName} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl md:text-4xl font-bold">
                {business.companyName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
              {business.companyName}
            </h1>
            {business.description && (
              <p className="text-sm md:text-base text-gray-600 line-clamp-2">
                {business.description}
              </p>
            )}
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          <div className="flex items-center gap-3 text-gray-700">
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
              <MailOutlined className="text-blue-600 text-lg" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500">Email</p>
              <p className="text-sm md:text-base font-medium truncate">{business.email}</p>
            </div>
          </div>

          {business.phone && (
            <div className="flex items-center gap-3 text-gray-700">
              <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                <PhoneOutlined className="text-green-600 text-lg" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500">Số điện thoại</p>
                <p className="text-sm md:text-base font-medium truncate">{business.phone}</p>
              </div>
            </div>
          )}

          {business.address && (
            <div className="flex items-center gap-3 text-gray-700">
              <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center flex-shrink-0">
                <EnvironmentOutlined className="text-orange-600 text-lg" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500">Địa chỉ</p>
                <p className="text-sm md:text-base font-medium line-clamp-1">{business.address}</p>
              </div>
            </div>
          )}

          {business.website && (
            <div className="flex items-center gap-3 text-gray-700">
              <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0">
                <GlobalOutlined className="text-purple-600 text-lg" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500">Website</p>
                <a 
                  href={business.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm md:text-base font-medium text-blue-600 hover:text-blue-700 truncate block"
                >
                  {business.website}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
