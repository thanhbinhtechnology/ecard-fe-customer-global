/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateOrderDto } from '../models/CreateOrderDto';
import type { UpdateOrderDto } from '../models/UpdateOrderDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OrdersService {
    /**
     * Tạo đơn hàng mới (có thể kèm services)
     * @returns any
     * @throws ApiError
     */
    public static orderControllerCreateOrder({
        requestBody,
    }: {
        requestBody: CreateOrderDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/orders',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Lấy danh sách đơn hàng
     * @returns any
     * @throws ApiError
     */
    public static orderControllerFindAllOrders({
        page = 1,
        limit = 10,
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
         * Filter by order status
         */
        status?: 'draft' | 'confirmed' | 'completed' | 'cancelled',
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/orders',
            query: {
                'page': page,
                'limit': limit,
                'status': status,
            },
        });
    }
    /**
     * Lấy chi tiết đơn hàng
     * @returns any
     * @throws ApiError
     */
    public static orderControllerFindOneOrder({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/orders/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Cập nhật đơn hàng
     * @returns any
     * @throws ApiError
     */
    public static orderControllerUpdateOrder({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: UpdateOrderDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/orders/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Xóa đơn hàng
     * @returns any
     * @throws ApiError
     */
    public static orderControllerRemoveOrder({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/orders/{id}',
            path: {
                'id': id,
            },
        });
    }
}
