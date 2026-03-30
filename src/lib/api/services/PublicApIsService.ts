/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PublicApIsService {
    /**
     * [PUBLIC] Lấy thiệp khách hàng đã xuất bản theo slug
     * Không cần JWT. Chỉ trả về thiệp có trạng thái published.
     * @returns any Chi tiết thiệp
     * @throws ApiError
     */
    public static publicCustomerCardControllerFindPublishedBySlug({
        slug,
    }: {
        /**
         * Slug duy nhất của thiệp
         */
        slug: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/public/customer-cards/slug/{slug}',
            path: {
                'slug': slug,
            },
            errors: {
                404: `Không tìm thấy hoặc chưa xuất bản`,
            },
        });
    }
    /**
     * [PUBLIC] Lấy thông tin doanh nghiệp theo accountId
     * API công khai - không cần authentication
     * @returns any Thông tin doanh nghiệp
     * @throws ApiError
     */
    public static publicBusinessControllerFindByAccountId({
        accountId,
    }: {
        /**
         * Account ID của doanh nghiệp
         */
        accountId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/public/business/by-account/{accountId}',
            path: {
                'accountId': accountId,
            },
            errors: {
                404: `Không tìm thấy doanh nghiệp`,
            },
        });
    }
    /**
     * [PUBLIC] Lấy thông tin doanh nghiệp theo slug
     * API công khai - không cần authentication
     * @returns any Thông tin doanh nghiệp
     * @throws ApiError
     */
    public static publicBusinessControllerFindBySlug({
        slug,
    }: {
        /**
         * Slug của doanh nghiệp
         */
        slug: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/public/business/by-slug/{slug}',
            path: {
                'slug': slug,
            },
            errors: {
                404: `Không tìm thấy doanh nghiệp`,
            },
        });
    }
}
