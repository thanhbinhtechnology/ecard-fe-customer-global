/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateEmployeeDto } from '../models/CreateEmployeeDto';
import type { UpdateEmployeeDto } from '../models/UpdateEmployeeDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class EmployeeManagementBusinessService {
    /**
     * [Business] Tạo nhân viên mới cho doanh nghiệp
     * @returns any
     * @throws ApiError
     */
    public static businessEmployeesControllerCreate({
        requestBody,
    }: {
        requestBody: CreateEmployeeDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/user-management/my-employees',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * [Business] Lấy danh sách nhân viên của doanh nghiệp
     * @returns any
     * @throws ApiError
     */
    public static businessEmployeesControllerFindMyEmployees({
        page = 1,
        limit = 10,
        search,
        position,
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
         * Lọc theo chức vụ
         */
        position?: string,
        /**
         * Lọc theo trạng thái
         */
        isActive?: boolean,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/user-management/my-employees',
            query: {
                'page': page,
                'limit': limit,
                'search': search,
                'position': position,
                'isActive': isActive,
            },
        });
    }
    /**
     * [Business] Lấy chi tiết nhân viên
     * @returns any
     * @throws ApiError
     */
    public static businessEmployeesControllerFindOne({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/user-management/my-employees/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * [Business] Cập nhật nhân viên
     * @returns any
     * @throws ApiError
     */
    public static businessEmployeesControllerUpdate({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: UpdateEmployeeDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/user-management/my-employees/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * [Business] Xóa nhân viên
     * @returns any
     * @throws ApiError
     */
    public static businessEmployeesControllerRemove({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/user-management/my-employees/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * [Business] Bật/tắt trạng thái nhân viên
     * @returns any
     * @throws ApiError
     */
    public static businessEmployeesControllerToggleStatus({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/user-management/my-employees/{id}/toggle-status',
            path: {
                'id': id,
            },
        });
    }
}
