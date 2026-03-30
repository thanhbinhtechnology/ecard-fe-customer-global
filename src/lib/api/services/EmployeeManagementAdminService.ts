/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateEmployeeDto } from '../models/CreateEmployeeDto';
import type { UpdateEmployeeDto } from '../models/UpdateEmployeeDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class EmployeeManagementAdminService {
    /**
     * [Admin] Tạo nhân viên mới
     * @returns any
     * @throws ApiError
     */
    public static employeesControllerCreate({
        requestBody,
    }: {
        requestBody: CreateEmployeeDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/user-management/employees',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * [Admin] Lấy danh sách tất cả nhân viên
     * @returns any
     * @throws ApiError
     */
    public static employeesControllerFindAll({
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
            url: '/api/v1/user-management/employees',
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
     * [Admin] Lấy chi tiết nhân viên
     * @returns any
     * @throws ApiError
     */
    public static employeesControllerFindOne({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/user-management/employees/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * [Admin] Cập nhật nhân viên
     * @returns any
     * @throws ApiError
     */
    public static employeesControllerUpdate({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: UpdateEmployeeDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/user-management/employees/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * [Admin] Xóa nhân viên
     * @returns any
     * @throws ApiError
     */
    public static employeesControllerRemove({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/user-management/employees/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * [Admin] Bật/tắt trạng thái nhân viên
     * @returns any
     * @throws ApiError
     */
    public static employeesControllerToggleStatus({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/user-management/employees/{id}/toggle-status',
            path: {
                'id': id,
            },
        });
    }
}
