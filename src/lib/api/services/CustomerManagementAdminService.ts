/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateCustomerDto } from '../models/CreateCustomerDto';
import type { UpdateCustomerDto } from '../models/UpdateCustomerDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CustomerManagementAdminService {
    /**
     * [Admin] Tạo khách hàng mới
     * @returns any
     * @throws ApiError
     */
    public static customersControllerCreate({
        requestBody,
    }: {
        requestBody: CreateCustomerDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/user-management/customers',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * [Admin] Lấy danh sách tất cả khách hàng
     * @returns any
     * @throws ApiError
     */
    public static customersControllerFindAll({
        page = 1,
        limit = 10,
        search,
        gender,
        isActive,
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
         * Tìm kiếm theo tên, email, SĐT
         */
        search?: string,
        /**
         * Lọc theo giới tính
         */
        gender?: 'male' | 'female' | 'other',
        /**
         * Lọc theo trạng thái
         */
        isActive?: boolean,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/user-management/customers',
            query: {
                'page': page,
                'limit': limit,
                'search': search,
                'gender': gender,
                'isActive': isActive,
            },
        });
    }
    /**
     * [Admin] Lấy chi tiết khách hàng
     * @returns any
     * @throws ApiError
     */
    public static customersControllerFindOne({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/user-management/customers/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * [Admin] Cập nhật khách hàng
     * @returns any
     * @throws ApiError
     */
    public static customersControllerUpdate({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: UpdateCustomerDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/user-management/customers/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * [Admin] Xóa khách hàng
     * @returns any
     * @throws ApiError
     */
    public static customersControllerRemove({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/user-management/customers/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * [Admin] Bật/tắt trạng thái khách hàng
     * @returns any
     * @throws ApiError
     */
    public static customersControllerToggleStatus({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/user-management/customers/{id}/toggle-status',
            path: {
                'id': id,
            },
        });
    }
}
