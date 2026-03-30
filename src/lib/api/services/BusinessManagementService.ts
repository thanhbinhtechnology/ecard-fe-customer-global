/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateBusinessDto } from '../models/CreateBusinessDto';
import type { UpdateBusinessDto } from '../models/UpdateBusinessDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BusinessManagementService {
    /**
     * [Admin] Tạo doanh nghiệp mới
     * @returns any
     * @throws ApiError
     */
    public static businessesControllerCreate({
        requestBody,
    }: {
        requestBody: CreateBusinessDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/user-management/businesses',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * [Admin] Lấy danh sách doanh nghiệp
     * @returns any
     * @throws ApiError
     */
    public static businessesControllerFindAll({
        page = 1,
        limit = 10,
        search,
        isActive,
        taxCode,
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
         * Tìm kiếm theo tên công ty, email
         */
        search?: string,
        /**
         * Lọc theo trạng thái
         */
        isActive?: boolean,
        /**
         * Lọc theo mã số thuế
         */
        taxCode?: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/user-management/businesses',
            query: {
                'page': page,
                'limit': limit,
                'search': search,
                'isActive': isActive,
                'taxCode': taxCode,
            },
        });
    }
    /**
     * [Business] Xem chi tiết doanh nghiệp của tôi
     * @returns any
     * @throws ApiError
     */
    public static businessesControllerGetMyBusinessProfile(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/user-management/businesses/me/profile',
        });
    }
    /**
     * [Business] Tự cập nhật thông tin doanh nghiệp
     * @returns any
     * @throws ApiError
     */
    public static businessesControllerUpdateMyBusinessProfile({
        requestBody,
    }: {
        requestBody: UpdateBusinessDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/user-management/businesses/me/profile',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * [Admin] Lấy chi tiết doanh nghiệp
     * @returns any
     * @throws ApiError
     */
    public static businessesControllerFindOne({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/user-management/businesses/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * [Admin] Cập nhật doanh nghiệp
     * @returns any
     * @throws ApiError
     */
    public static businessesControllerUpdate({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: UpdateBusinessDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/user-management/businesses/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * [Admin] Xóa doanh nghiệp
     * @returns any
     * @throws ApiError
     */
    public static businessesControllerRemove({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/user-management/businesses/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * [Admin] Bật/tắt trạng thái doanh nghiệp
     * @returns any
     * @throws ApiError
     */
    public static businessesControllerToggleStatus({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/user-management/businesses/{id}/toggle-status',
            path: {
                'id': id,
            },
        });
    }
}
