/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateCardTemplateDto } from '../models/CreateCardTemplateDto';
import type { UpdateCardTemplateDto } from '../models/UpdateCardTemplateDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CardTemplatesService {
    /**
     * Tạo thiệp mẫu mới (Admin: system template, Business/Employee: business template)
     * @returns any
     * @throws ApiError
     */
    public static cardTemplateControllerCreate({
        requestBody,
    }: {
        requestBody: CreateCardTemplateDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/card-templates',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Lấy danh sách thiệp mẫu với filter
     * @returns any
     * @throws ApiError
     */
    public static cardTemplateControllerFindAll({
        page = 1,
        limit = 10,
        businessId,
        status,
        visibility,
        category,
        search,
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
         * Filter by business ID (Admin only)
         */
        businessId?: string,
        /**
         * Filter by template status
         */
        status?: 'draft' | 'published' | 'archived',
        /**
         * Filter by visibility
         */
        visibility?: 'public' | 'business_private',
        /**
         * Filter by category
         */
        category?: 'wedding' | 'birthday' | 'business' | 'new_year' | 'christmas' | 'anniversary' | 'thank_you' | 'invitation' | 'other',
        /**
         * Search by name or description
         */
        search?: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/card-templates',
            query: {
                'page': page,
                'limit': limit,
                'businessId': businessId,
                'status': status,
                'visibility': visibility,
                'category': category,
                'search': search,
            },
        });
    }
    /**
     * Lấy templates khả dụng cho business (System + Business templates)
     * @returns any
     * @throws ApiError
     */
    public static cardTemplateControllerFindAvailableForBusiness({
        businessId,
    }: {
        businessId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/card-templates/available/{businessId}',
            path: {
                'businessId': businessId,
            },
        });
    }
    /**
     * Lấy chi tiết thiệp mẫu theo ID
     * @returns any
     * @throws ApiError
     */
    public static cardTemplateControllerFindOne({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/card-templates/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Cập nhật thiệp mẫu
     * @returns any
     * @throws ApiError
     */
    public static cardTemplateControllerUpdate({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: UpdateCardTemplateDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/card-templates/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Xóa thiệp mẫu
     * @returns any
     * @throws ApiError
     */
    public static cardTemplateControllerRemove({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/card-templates/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Nhân bản thiệp mẫu
     * @returns any
     * @throws ApiError
     */
    public static cardTemplateControllerDuplicate({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/card-templates/{id}/duplicate',
            path: {
                'id': id,
            },
        });
    }
}
