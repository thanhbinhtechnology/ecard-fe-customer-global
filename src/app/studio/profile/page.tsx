'use client';

import { type ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Button, message, Spin } from 'antd';
import { LoadingOutlined, ShareAltOutlined } from '@ant-design/icons';
import Sidebar from '@/components/layout/Sidebar';
import StudioHeader from '@/components/layout/StudioHeader';
import { BusinessManagementService } from '@/lib/api/services/BusinessManagementService';
import { UploadManagementService } from '@/lib/api/services/UploadManagementService';

interface BusinessProfile {
  id: string;
  slug?: string;
  companyName?: string;
  businessCode?: string;
  taxCode?: string;
  address?: string;
  phone?: string;
  website?: string;
  logo?: string;
  description?: string;
  contactPersonName?: string;
  contactPersonPhone?: string;
  contactPersonEmail?: string;
  isActive?: boolean;
  accountId?: string;
  account?: {
    email?: string;
    fullName?: string;
  };
  createdAt?: string;
  updatedAt?: string;
}

type EditableProfile = Omit<
  BusinessProfile,
  'id' | 'accountId' | 'account' | 'createdAt' | 'updatedAt' | 'isActive'
>;

const emptyProfile: EditableProfile = {
  slug: '',
  companyName: '',
  businessCode: '',
  taxCode: '',
  address: '',
  phone: '',
  website: '',
  logo: '',
  description: '',
  contactPersonName: '',
  contactPersonPhone: '',
  contactPersonEmail: '',
};

const unwrapResponse = (response: any) => {
  const payload = response?.data ?? response;
  return payload?.data ?? payload;
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [draft, setDraft] = useState<EditableProfile>(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [editing, setEditing] = useState(false);
  const logoInputRef = useRef<HTMLInputElement | null>(null);

  const displayName = profile?.companyName || 'Doanh nghiep';
  const initials = useMemo(() => {
    const source = displayName.trim();
    const parts = source.split(' ');
    if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
    return source[0]?.toUpperCase() || 'D';
  }, [displayName]);

  const hydrateDraft = (data: BusinessProfile) => {
    const fallbackEmail = data.contactPersonEmail || data.account?.email || '';
    setDraft({
      slug: data.slug || '',
      companyName: data.companyName || '',
      businessCode: data.businessCode || '',
      taxCode: data.taxCode || '',
      address: data.address || '',
      phone: data.phone || '',
      website: data.website || '',
      logo: data.logo || '',
      description: data.description || '',
      contactPersonName: data.contactPersonName || '',
      contactPersonPhone: data.contactPersonPhone || '',
      contactPersonEmail: fallbackEmail,
    });
  };

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await BusinessManagementService.businessesControllerGetMyBusinessProfile();
      const data = unwrapResponse(response);
      setProfile(data || null);
      if (data) {
        hydrateDraft(data);
      }
    } catch (error) {
      console.error('Failed to fetch business profile:', error);
      message.error('Khong the tai thong tin doanh nghiep');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (key: keyof EditableProfile, value: string) => {
    setDraft((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleCancel = () => {
    if (profile) {
      hydrateDraft(profile);
    } else {
      setDraft(emptyProfile);
    }
    setEditing(false);
  };

  const normalizePayload = (data: EditableProfile) => {
    const cleaned: Record<string, string> = {};
    (Object.keys(data) as Array<keyof EditableProfile>).forEach((key) => {
      const rawValue = data[key];
      const value = typeof rawValue === 'string' ? rawValue.trim() : rawValue;
      if (value !== undefined) {
        cleaned[key] = value as string;
      }
    });
    if (!cleaned.contactPersonEmail && profile?.account?.email) {
      cleaned.contactPersonEmail = profile.account.email;
    }
    return cleaned as EditableProfile;
  };

  const handleSave = async () => {
    if (!draft.slug?.trim()) {
      message.error('Vui lòng nhập Slug (tên viết tắt) cho doanh nghiệp');
      return;
    }
    if (!/^[a-z0-9-]+$/.test(draft.slug.trim())) {
      message.error('Slug chỉ được chứa chữ thường, số và dấu gạch ngang (-)');
      return;
    }
    try {
      setSaving(true);
      const response = await BusinessManagementService.businessesControllerUpdateMyBusinessProfile({
        requestBody: normalizePayload(draft) as any,
      });
      const data = unwrapResponse(response);
      setProfile(data || null);
      if (data) {
        hydrateDraft(data);
      }
      message.success('Cap nhat ho so thanh cong');
      setEditing(false);
    } catch (error) {
      console.error('Failed to update business profile:', error);
      message.error('Cap nhat ho so that bai');
    } finally {
      setSaving(false);
    }
  };

  const handleShareProfile = () => {
    const slug = (profile?.slug || draft.slug || '').trim();
    if (!slug) {
      message.warning('Vui lòng cập nhật Slug trước khi chia sẻ hồ sơ');
      return;
    }
    window.open(`/profile/${slug}`, '_blank', 'noopener,noreferrer');
  };

  const handleLogoFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      message.error('Vui lòng chọn file ảnh hợp lệ');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      message.error('Kích thước ảnh tối đa 5MB');
      return;
    }

    try {
      setUploadingLogo(true);
      const response = await UploadManagementService.uploadControllerUploadBusinessLogo({
        formData: {
          file,
        },
      });

      const payload = response as any;
      const uploadData = payload?.data?.data ?? payload?.data ?? payload;
      const uploadedUrl = uploadData?.url;

      if (!uploadedUrl) {
        throw new Error('Upload response does not contain url');
      }

      handleChange('logo', uploadedUrl);
      message.success('Tải logo lên thành công. Đừng quên lưu thay đổi!');
    } catch (error) {
      console.error('Failed to upload logo:', error);
      message.error('Không thể tải logo lên');
    } finally {
      setUploadingLogo(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-light">
        <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background-light overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <StudioHeader title="Hồ sơ doanh nghiệp" />
        <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="h-25 md:h-40 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />
            <div className="px-6 md:px-10 pb-8">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 -mt-14">
                <div className="flex items-end gap-4">
                  <div className="relative size-28 md:size-32 rounded-full bg-white border-4 border-white shadow-lg overflow-hidden flex items-center justify-center">
                    {draft.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={draft.logo} alt={displayName} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 text-white text-3xl md:text-4xl font-bold flex items-center justify-center">
                        {initials}
                      </div>
                    )}
                    {editing && (
                      <>
                        <div className="absolute right-1 bottom-1 z-10 size-8 rounded-full bg-white text-gray-700 border border-gray-200 shadow flex items-center justify-center pointer-events-none">
                          <span className="material-symbols-outlined text-base">photo_camera</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => logoInputRef.current?.click()}
                          disabled={uploadingLogo}
                          className="absolute inset-0 bg-black/45 text-white text-xs font-bold flex items-center justify-center gap-2 opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-opacity disabled:opacity-70"
                        >
                          <span className="material-symbols-outlined text-base">
                            {uploadingLogo ? 'sync' : 'photo_camera'}
                          </span>
                          <span>{uploadingLogo ? 'Đang tải...' : 'Tải logo'}</span>
                        </button>
                        <input
                          ref={logoInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleLogoFileChange}
                          className="hidden"
                        />
                      </>
                    )}
                  </div>
                  <div className="space-y-1">
                    {editing ? (
                      <input
                        value={draft.companyName}
                        onChange={(e) => handleChange('companyName', e.target.value)}
                        className="text-2xl md:text-3xl font-bold text-gray-900 border-b border-gray-200 focus:border-primary outline-none w-full"
                        placeholder="Tên doanh nghiệp"
                      />
                    ) : (
                      <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{displayName}</h1>
                    )}
                    <p className="text-sm text-gray-500">Hồ sơ doanh nghiệp</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {!editing ? (
                    <>
                      <Button
                        type="default"
                        icon={<ShareAltOutlined />}
                        size="large"
                        onClick={handleShareProfile}
                        className="!h-[46px] !rounded-xl !border-gray-200 !font-semibold hover:!border-primary hover:!text-primary"
                      >
                        Chia sẻ hồ sơ
                      </Button>
                      <button
                        onClick={() => setEditing(true)}
                        className="px-5 py-2.5 rounded-xl bg-primary text-white font-bold hover:brightness-105"
                      >
                        Chỉnh sửa hồ sơ
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={handleCancel}
                        className="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50"
                      >
                        Hủy
                      </button>
                      <button
                        onClick={handleSave}
                        disabled={saving}
                        className="px-5 py-2.5 rounded-xl bg-primary text-white font-bold hover:brightness-105 disabled:opacity-60"
                      >
                        {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs uppercase tracking-wide text-gray-500 mb-2">Mô tả</p>
                  {editing ? (
                    <textarea
                      value={draft.description}
                      onChange={(e) => handleChange('description', e.target.value)}
                      className="w-full min-h-[120px] rounded-lg border border-gray-200 p-3 text-sm focus:border-primary outline-none"
                      placeholder="Giới thiệu về doanh nghiệp"
                    />
                  ) : (
                    <p className="text-sm text-gray-700">
                      {profile?.description || 'Chưa có mô tả doanh nghiệp.'}
                    </p>
                  )}
                </div>

                <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                  <p className="text-xs uppercase tracking-wide text-gray-500">Thông tin liên hệ</p>
                  <div className="space-y-2">
                    <FieldRow
                      label="Email liên hệ"
                      value={draft.contactPersonEmail || profile?.contactPersonEmail || profile?.account?.email || ''}
                      editing={editing}
                      onChange={(value) => handleChange('contactPersonEmail', value)}
                      placeholder="Email liên hệ"
                    />
                    <FieldRow
                      label="Người liên hệ"
                      value={draft.contactPersonName}
                      editing={editing}
                      onChange={(value) => handleChange('contactPersonName', value)}
                      placeholder="Người phụ trách liên hệ"
                    />
                    <FieldRow
                      label="Số điện thoại liên hệ"
                      value={draft.contactPersonPhone || draft.phone}
                      editing={editing}
                      onChange={(value) => handleChange('contactPersonPhone', value)}
                      placeholder="Số điện thoại liên hệ"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <div className="lg:col-span-1 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Thông tin doanh nghiệp</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FieldBlock
                  label="Slug (tên viết tắt)"
                  value={draft.slug}
                  editing={editing}
                  onChange={(value) => handleChange('slug', value.toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-'))}
                  placeholder="vd: cty-abc, thiep-viet"
                  hint="Chỉ chữ thường, số và dấu -. Dùng trong đường dẫn hồ sơ."
                  required
                />
                <FieldBlock
                  label="Mã doanh nghiệp"
                  value={draft.businessCode}
                  editing={editing}
                  onChange={(value) => handleChange('businessCode', value)}
                  placeholder="Mã doanh nghiệp"
                />
                <FieldBlock
                  label="Mã số thuế"
                  value={draft.taxCode}
                  editing={editing}
                  onChange={(value) => handleChange('taxCode', value)}
                  placeholder="Mã số thuế"
                />
                <FieldBlock
                  label="Số điện thoại"
                  value={draft.phone}
                  editing={editing}
                  onChange={(value) => handleChange('phone', value)}
                  placeholder="Số điện thoại"
                />
                <FieldBlock
                  label="Website"
                  value={draft.website}
                  editing={editing}
                  onChange={(value) => handleChange('website', value)}
                  placeholder="https://"
                />
                <FieldBlock
                  label="Địa chỉ"
                  value={draft.address}
                  editing={editing}
                  onChange={(value) => handleChange('address', value)}
                  placeholder="Địa chỉ"
                  wide
                />
              </div>
            </div>

            {/* <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-gray-900">Thương hiệu</h2>
              <FieldBlock
                label="Logo URL"
                value={draft.logo}
                editing={editing}
                onChange={(value) => handleChange('logo', value)}
                placeholder="https://"
                wide
              />
              <div className="rounded-xl border border-dashed border-gray-200 p-4 text-sm text-gray-500">
                {draft.logo ? 'Logo sẽ được cập nhật ngay sau khi lưu.' : 'Thêm logo để tăng độ nhận diện thương hiệu.'}
              </div>
            </div> */}
          </div>
        </div>
      </main>
    </div>
  );
}

function FieldBlock({
  label,
  value,
  editing,
  onChange,
  placeholder,
  hint,
  wide,
  required,
}: {
  label: string;
  value: string | undefined;
  editing: boolean;
  onChange: (value: string) => void;
  placeholder?: string;
  hint?: string;
  wide?: boolean;
  required?: boolean;
}) {
  const isEmpty = required && editing && !value?.trim();
  return (
    <div className={wide ? 'md:col-span-2' : ''}>
      <p className="text-xs uppercase tracking-wide text-gray-400 mb-2">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </p>
      {editing ? (
        <>
          <input
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:border-primary outline-none ${
              isEmpty ? 'border-red-400 bg-red-50' : 'border-gray-200'
            }`}
            placeholder={placeholder}
          />
          {isEmpty && <p className="text-xs text-red-500 mt-1">Trường này bắt buộc</p>}
          {hint && !isEmpty && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
        </>
      ) : (
        <p className="text-sm font-medium text-gray-800">{value || '-'}</p>
      )}
    </div>
  );
}

function FieldRow({
  label,
  value,
  editing,
  onChange,
  placeholder,
}: {
  label: string;
  value: string | undefined;
  editing: boolean;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-xs uppercase tracking-wide text-gray-400">{label}</p>
      {editing ? (
        <input
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary outline-none"
          placeholder={placeholder}
        />
      ) : (
        <p className="text-sm font-medium text-gray-800">{value || '-'}</p>
      )}
    </div>
  );
}
