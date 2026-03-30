/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateWeddingResponseDto } from '../models/CreateWeddingResponseDto';
import type { UpdateWeddingResponseDto } from '../models/UpdateWeddingResponseDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class WeddingResponsesService {
    /**
     * [PUBLIC] Lấy tất cả wedding responses theo số điện thoại
     * Endpoint công khai không cần authentication. Tìm CustomerBusiness có phoneNumber truyền vào và trả về tất cả wedding responses của họ.
     * @returns any Danh sách wedding responses
     * @throws ApiError
     */
    public static weddingResponseControllerFindByPhoneNumber({
        phoneNumber,
    }: {
        /**
         * Số điện thoại của CustomerBusiness
         */
        phoneNumber: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/wedding-responses/public/phone/{phoneNumber}',
            path: {
                'phoneNumber': phoneNumber,
            },
            errors: {
                404: `Không tìm thấy CustomerBusiness với số điện thoại này`,
            },
        });
    }
    /**
     * [PUBLIC] Danh sách lời chúc theo slug thiệp (đã xuất bản)
     * Trả về RSVP / lời chúc gắn với thiệp qua customerCardId. Chỉ thiệp published.
     * @returns any card + data[]
     * @throws ApiError
     */
    public static weddingResponseControllerFindByCustomerCardSlugPublic({
        cardSlug,
    }: {
        /**
         * Slug của thiệp khách hàng
         */
        cardSlug: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/wedding-responses/public/customer-card-slug/{cardSlug}',
            path: {
                'cardSlug': cardSlug,
            },
            errors: {
                404: `Không tìm thấy thiệp`,
            },
        });
    }
    /**
     * [PUBLIC] Lấy wedding response theo slug
     * Endpoint công khai không cần authentication. Trả về wedding response theo slug.
     * @returns any Wedding response
     * @throws ApiError
     */
    public static weddingResponseControllerFindBySlug({
        slug,
    }: {
        /**
         * Slug của wedding response
         */
        slug: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/wedding-responses/public/slug/{slug}',
            path: {
                'slug': slug,
            },
            errors: {
                404: `Không tìm thấy wedding response với slug này`,
            },
        });
    }
    /**
     * Tạo wedding response mới
     * @returns any Wedding response đã được tạo thành công
     * @throws ApiError
     */
    public static weddingResponseControllerCreate({
        requestBody,
    }: {
        requestBody: CreateWeddingResponseDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/wedding-responses',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Dữ liệu không hợp lệ`,
                401: `Chưa xác thực`,
                403: `Không có quyền`,
            },
        });
    }
    /**
     * Lấy danh sách wedding responses với filter
     * @returns any Danh sách wedding responses
     * @throws ApiError
     */
    public static weddingResponseControllerFindAll({
        customerBsId,
        slug,
        search,
        join,
        place,
        page = 1,
        limit = 10,
    }: {
        /**
         * Customer-Business ID to filter by
         */
        customerBsId?: string,
        /**
         * Filter by slug
         */
        slug?: string,
        /**
         * Search by guest name
         */
        search?: string,
        /**
         * Filter by join status (Có/Không)
         */
        join?: string,
        /**
         * Filter by place
         */
        place?: string,
        /**
         * Page number
         */
        page?: number,
        /**
         * Items per page
         */
        limit?: number,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/wedding-responses',
            query: {
                'customerBsId': customerBsId,
                'slug': slug,
                'search': search,
                'join': join,
                'place': place,
                'page': page,
                'limit': limit,
            },
            errors: {
                401: `Chưa xác thực`,
            },
        });
    }
    /**
     * Lấy wedding responses theo customer-business ID
     * @returns any Danh sách wedding responses
     * @throws ApiError
     */
    public static weddingResponseControllerFindByCustomerBusiness({
        customerBsId,
    }: {
        /**
         * Customer-Business ID
         */
        customerBsId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/wedding-responses/customer-business/{customerBsId}',
            path: {
                'customerBsId': customerBsId,
            },
            errors: {
                401: `Chưa xác thực`,
                403: `Không có quyền`,
            },
        });
    }
    /**
     * Thống kê wedding responses
     * @returns any Thống kê wedding responses
     * @throws ApiError
     */
    public static weddingResponseControllerGetStats({
        customerBsId,
    }: {
        /**
         * Customer-Business ID
         */
        customerBsId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/wedding-responses/stats/{customerBsId}',
            path: {
                'customerBsId': customerBsId,
            },
            errors: {
                401: `Chưa xác thực`,
                403: `Không có quyền`,
            },
        });
    }
    /**
     * Danh sách lời chúc theo slug thiệp (chủ thiệp / nhân viên)
     * Trả về lời chúc gắn customerCardId; cho phép thiệp nháp nếu có quyền.
     * @returns any card + data[]
     * @throws ApiError
     */
    public static weddingResponseControllerFindByCustomerCardSlugProtected({
        cardSlug,
    }: {
        /**
         * Slug của thiệp khách hàng
         */
        cardSlug: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/wedding-responses/by-customer-card-slug/{cardSlug}',
            path: {
                'cardSlug': cardSlug,
            },
            errors: {
                401: `Chưa xác thực`,
                403: `Không có quyền`,
                404: `Không tìm thấy thiệp`,
            },
        });
    }
    /**
     * Lấy wedding response theo ID
     * @returns any Wedding response
     * @throws ApiError
     */
    public static weddingResponseControllerFindOne({
        id,
    }: {
        /**
         * Wedding Response ID
         */
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/wedding-responses/{id}',
            path: {
                'id': id,
            },
            errors: {
                401: `Chưa xác thực`,
                403: `Không có quyền`,
                404: `Không tìm thấy`,
            },
        });
    }
    /**
     * Cập nhật wedding response
     * @returns any Wedding response đã được cập nhật
     * @throws ApiError
     */
    public static weddingResponseControllerUpdate({
        id,
        requestBody,
    }: {
        /**
         * Wedding Response ID
         */
        id: string,
        requestBody: UpdateWeddingResponseDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/wedding-responses/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Dữ liệu không hợp lệ`,
                401: `Chưa xác thực`,
                403: `Không có quyền`,
                404: `Không tìm thấy`,
            },
        });
    }
    /**
     * Xóa wedding response
     * @returns any Wedding response đã được xóa
     * @throws ApiError
     */
    public static weddingResponseControllerRemove({
        id,
    }: {
        /**
         * Wedding Response ID
         */
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/wedding-responses/{id}',
            path: {
                'id': id,
            },
            errors: {
                401: `Chưa xác thực`,
                403: `Không có quyền`,
                404: `Không tìm thấy`,
            },
        });
    }
}
