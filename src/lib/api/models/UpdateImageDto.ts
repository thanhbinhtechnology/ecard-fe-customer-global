/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UpdateImageDto = {
    /**
     * ID của khách hàng thuộc doanh nghiệp
     */
    customerBsId?: string;
    /**
     * ID thiệp khách hàng (customer_cards.id)
     */
    cardId?: string;
    /**
     * Mô tả ảnh
     */
    description?: string;
    /**
     * Tags để phân loại ảnh (có thể gửi dưới dạng string phân cách bằng dấu phẩy hoặc array)
     */
    tags?: Array<string>;
};

