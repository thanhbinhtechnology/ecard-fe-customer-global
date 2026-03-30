/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateCustomerCardDto } from '../models/CreateCustomerCardDto';
import type { UpdateCustomerCardDto } from '../models/UpdateCustomerCardDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CustomerCardsService {
    /**
     * Tạo customer card từ service
     * @returns any
     * @throws ApiError
     */
    public static customerCardControllerCreateCustomerCard({
        requestBody,
    }: {
        requestBody: CreateCustomerCardDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customer-cards',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Lấy danh sách customer cards
     * @returns any
     * @throws ApiError
     */
    public static customerCardControllerFindAllCustomerCards({
        page = 1,
        limit = 10,
        search,
        status,
    }: {
        /**
         * Page number (1-based)
         */
        page?: number,
        /**
         * Number of items per page
         */
        limit?: number,
        /**
         * Search by card name, customer name, or design content
         */
        search?: string,
        /**
         * Filter by card status
         */
        status?: 'draft' | 'published',
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customer-cards',
            query: {
                'page': page,
                'limit': limit,
                'search': search,
                'status': status,
            },
        });
    }
    /**
     * Kiểm tra slug thiệp có còn trống (không trùng thiệp khác)
     * Truyền excludeCardId khi đang sửa thiệp — slug hiện tại của thiệp đó không bị coi là trùng.
     * @returns any
     * @throws ApiError
     */
    public static customerCardControllerCheckSlugAvailability({
        slug,
        excludeCardId,
    }: {
        /**
         * Giá trị slug cần kiểm tra (có thể gửi dạng người dùng nhập, server sẽ chuẩn hóa)
         */
        slug: string,
        /**
         * ID thiệp đang sửa — slug của chính thiệp này không tính là trùng
         */
        excludeCardId?: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customer-cards/slug-availability',
            query: {
                'slug': slug,
                'excludeCardId': excludeCardId,
            },
        });
    }
    /**
     * Lấy chi tiết customer card theo slug
     * Cần JWT. Dùng cho xem trước nháp / tải thiệp theo đường dẫn slug trong phạm vi quyền business.
     * @returns any
     * @throws ApiError
     */
    public static customerCardControllerFindOneCustomerCardBySlug({
        slug,
    }: {
        slug: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customer-cards/by-slug/{slug}',
            path: {
                'slug': slug,
            },
        });
    }
    /**
     * Lấy chi tiết customer card
     * @returns any
     * @throws ApiError
     */
    public static customerCardControllerFindOneCustomerCard({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customer-cards/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Cập nhật customer card
     * @returns any
     * @throws ApiError
     */
    public static customerCardControllerUpdateCustomerCard({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: UpdateCustomerCardDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/customer-cards/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Xóa customer card
     * @returns any
     * @throws ApiError
     */
    public static customerCardControllerRemoveCustomerCard({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/customer-cards/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Nhân bản customer card
     * @returns any
     * @throws ApiError
     */
    public static customerCardControllerDuplicateCustomerCard({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customer-cards/{id}/duplicate',
            path: {
                'id': id,
            },
        });
    }
}
