/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateCustomerCardDto = {
    /**
     * Card template ID to initialize customer card data
     */
    templateId?: string;
    /**
     * Service ID (optional in phase 1)
     */
    serviceId?: string;
    /**
     * Customer-Business relationship ID
     */
    customerBsId?: string;
    /**
     * Card name
     */
    name?: string;
    /**
     * Card status
     */
    status?: CreateCustomerCardDto.status;
    /**
     * Card design data (Canva-style JSON)
     */
    dataJson: Record<string, any>;
    /**
     * Preview image URL
     */
    previewUrl?: string;
    /**
     * Share URL
     */
    shareUrl?: string;
    /**
     * Đường dẫn thân thiện cho link thiệp. Nếu không gửi, hệ thống tạo từ tên thiệp.
     */
    slug?: string;
};
export namespace CreateCustomerCardDto {
    /**
     * Card status
     */
    export enum status {
        DRAFT = 'draft',
        PUBLISHED = 'published',
    }
}

