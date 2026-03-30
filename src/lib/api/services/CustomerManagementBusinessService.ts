/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddCustomerToBusinessDto } from '../models/AddCustomerToBusinessDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CustomerManagementBusinessService {
    /**
     * [Business] Lấy danh sách khách hàng của doanh nghiệp
     * @returns any
     * @throws ApiError
     */
    public static businessCustomersControllerFindMyCustomers({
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
            url: '/api/v1/user-management/my-customers',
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
     * [Business] Thêm khách hàng vào doanh nghiệp
     * @returns any
     * @throws ApiError
     */
    public static businessCustomersControllerAddCustomer({
        requestBody,
    }: {
        requestBody: AddCustomerToBusinessDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/user-management/my-customers',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * [Business] Xóa khách hàng khỏi doanh nghiệp
     * @returns any
     * @throws ApiError
     */
    public static businessCustomersControllerRemoveCustomer({
        customerId,
    }: {
        customerId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/user-management/my-customers/{customerId}',
            path: {
                'customerId': customerId,
            },
        });
    }
}
