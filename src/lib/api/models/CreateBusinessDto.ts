/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateBusinessDto = {
    /**
     * Email đăng nhập
     */
    email: string;
    /**
     * Mật khẩu
     */
    password: string;
    /**
     * Tên công ty
     */
    companyName: string;
    /**
     * Mã số doanh nghiệp
     */
    businessCode?: string;
    /**
     * Mã số thuế
     */
    taxCode?: string;
    /**
     * Địa chỉ
     */
    address?: string;
    /**
     * Số điện thoại
     */
    phone?: string;
    /**
     * Website
     */
    website?: string;
    /**
     * Logo
     */
    logo?: string;
    /**
     * Mô tả
     */
    description?: string;
    /**
     * Slug doanh nghiệp
     */
    slug: string;
    /**
     * Tên người liên hệ
     */
    contactPersonName: string;
    /**
     * SĐT người liên hệ
     */
    contactPersonPhone?: string;
    /**
     * Email người liên hệ
     */
    contactPersonEmail?: string;
};

