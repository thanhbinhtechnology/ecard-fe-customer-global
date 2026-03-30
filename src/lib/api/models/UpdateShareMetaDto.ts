/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UpdateShareMetaDto = {
    /**
     * Slug duy nhất để tạo link chia sẻ
     */
    slug?: string;
    /**
     * Tiêu đề hiển thị khi chia sẻ
     */
    title?: string;
    /**
     * Mô tả hiển thị khi chia sẻ
     */
    description?: string;
    /**
     * Ảnh OG public URL
     */
    image?: string;
    /**
     * Canonical URL cho link chia sẻ
     */
    canonicalUrl?: string;
    /**
     * URL frontend redirect khi user mở link
     */
    redirectUrl?: string;
    /**
     * Business ID (admin có thể chỉ định)
     */
    businessId?: string;
};

