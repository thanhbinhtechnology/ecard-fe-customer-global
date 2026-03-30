/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateMusicDto } from '../models/CreateMusicDto';
import type { UpdateMusicDto } from '../models/UpdateMusicDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class MusicManagementService {
    /**
     * Add new music URL
     * @returns any Music added successfully
     * @throws ApiError
     */
    public static musicControllerCreate({
        requestBody,
    }: {
        requestBody: CreateMusicDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/music',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Bad request`,
                401: `Unauthorized`,
            },
        });
    }
    /**
     * Get all music with filters and pagination
     * @returns any Music list retrieved successfully
     * @throws ApiError
     */
    public static musicControllerFindAll({
        page = 1,
        limit = 20,
        search,
        businessId,
        customerBsId,
        tag,
    }: {
        /**
         * Page number
         */
        page?: number,
        /**
         * Items per page
         */
        limit?: number,
        /**
         * Search by name or description
         */
        search?: string,
        /**
         * Filter by business ID
         */
        businessId?: string,
        /**
         * Filter by customer business ID
         */
        customerBsId?: string,
        /**
         * Filter by tag
         */
        tag?: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/music',
            query: {
                'page': page,
                'limit': limit,
                'search': search,
                'businessId': businessId,
                'customerBsId': customerBsId,
                'tag': tag,
            },
        });
    }
    /**
     * Upload music file (MP3, MP4, WAV, OGG)
     * @returns any Music file uploaded successfully
     * @throws ApiError
     */
    public static musicControllerUploadMusic({
        formData,
    }: {
        /**
         * Music file and metadata
         */
        formData: {
            /**
             * Music file (MP3, MP4, WAV, OGG)
             */
            file: Blob;
            /**
             * Business ID (required for ADMIN)
             */
            businessId?: string;
            /**
             * Customer Business ID
             */
            customerBsId?: string;
            /**
             * Music name (optional, uses filename if not provided)
             */
            name?: string;
            /**
             * Music description
             */
            description?: string;
            /**
             * Tags (comma-separated or array)
             */
            tags?: string;
            /**
             * Folder in Cloudinary
             */
            folder?: string;
        },
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/music/upload',
            formData: formData,
            mediaType: 'multipart/form-data',
            errors: {
                400: `Bad request - Invalid file type`,
                401: `Unauthorized`,
            },
        });
    }
    /**
     * Get all music for a specific customer
     * @returns any Customer music retrieved successfully
     * @throws ApiError
     */
    public static musicControllerFindByCustomer({
        customerBsId,
    }: {
        customerBsId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/music/customer/{customerBsId}',
            path: {
                'customerBsId': customerBsId,
            },
        });
    }
    /**
     * Get music statistics
     * @returns any Statistics retrieved successfully
     * @throws ApiError
     */
    public static musicControllerGetStats(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/music/stats',
        });
    }
    /**
     * Get music by ID
     * @returns any Music retrieved successfully
     * @throws ApiError
     */
    public static musicControllerFindOne({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/music/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Music not found`,
            },
        });
    }
    /**
     * Update music information
     * @returns any Music updated successfully
     * @throws ApiError
     */
    public static musicControllerUpdate({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: UpdateMusicDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/music/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                404: `Music not found`,
            },
        });
    }
    /**
     * Delete music
     * @returns any Music deleted successfully
     * @throws ApiError
     */
    public static musicControllerRemove({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/music/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Music not found`,
            },
        });
    }
}
