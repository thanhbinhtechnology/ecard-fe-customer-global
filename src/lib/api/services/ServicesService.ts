/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateServiceDto } from '../models/CreateServiceDto';
import type { UpdateServiceDto } from '../models/UpdateServiceDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ServicesService {
    /**
     * Thêm service vào order
     * @returns any
     * @throws ApiError
     */
    public static serviceControllerAddServiceToOrder({
        requestBody,
    }: {
        requestBody: CreateServiceDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/services',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Cập nhật service
     * @returns any
     * @throws ApiError
     */
    public static serviceControllerUpdateService({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: UpdateServiceDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/services/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Xóa service
     * @returns any
     * @throws ApiError
     */
    public static serviceControllerRemoveService({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/services/{id}',
            path: {
                'id': id,
            },
        });
    }
}
