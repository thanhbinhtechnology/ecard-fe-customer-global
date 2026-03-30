/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateShareMetaDto } from '../models/CreateShareMetaDto';
import type { UpdateShareMetaDto } from '../models/UpdateShareMetaDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ShareMetaService {
    /**
     * Tạo metadata theo slug
     * @returns any Tạo metadata thành công
     * @throws ApiError
     */
    public static shareMetaAdminControllerCreate({
        requestBody,
    }: {
        requestBody: CreateShareMetaDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/share-meta',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Cập nhật metadata theo slug
     * @returns any Cập nhật metadata thành công
     * @throws ApiError
     */
    public static shareMetaAdminControllerUpdate({
        slug,
        requestBody,
    }: {
        slug: string,
        requestBody: UpdateShareMetaDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/share-meta/{slug}',
            path: {
                'slug': slug,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Lấy metadata theo slug
     * @returns any Lấy metadata thành công
     * @throws ApiError
     */
    public static shareMetaAdminControllerFindBySlug({
        slug,
    }: {
        slug: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/share-meta/{slug}',
            path: {
                'slug': slug,
            },
        });
    }
}
