/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MultipleUploadResponseDto } from '../models/MultipleUploadResponseDto';
import type { UploadResponseDto } from '../models/UploadResponseDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UploadManagementService {
    /**
     * Upload single file
     * @returns UploadResponseDto
     * @throws ApiError
     */
    public static uploadControllerUploadSingle({
        formData,
    }: {
        formData: {
            /**
             * File cần upload
             */
            file?: Blob;
            /**
             * Thư mục lưu trữ
             */
            folder?: 'avatars' | 'cards' | 'templates' | 'businesses' | 'products' | 'temp';
            /**
             * Chất lượng ảnh
             */
            quality?: 'auto:best' | 'auto:good' | 'auto:eco' | 'auto:low';
            /**
             * Chiều rộng tối đa
             */
            maxWidth?: number;
            /**
             * Chiều cao tối đa
             */
            maxHeight?: number;
        },
    }): CancelablePromise<UploadResponseDto> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/upload/single',
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * Upload multiple files (max 10 files)
     * @returns MultipleUploadResponseDto
     * @throws ApiError
     */
    public static uploadControllerUploadMultiple({
        formData,
    }: {
        formData: {
            /**
             * Danh sách file cần upload (tối đa 10 files)
             */
            files?: Array<Blob>;
            /**
             * Thư mục lưu trữ
             */
            folder?: string;
            /**
             * Chất lượng ảnh
             */
            quality?: string;
        },
    }): CancelablePromise<MultipleUploadResponseDto> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/upload/multiple',
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * Upload avatar (max 2MB, jpg/png/webp only)
     * @returns UploadResponseDto
     * @throws ApiError
     */
    public static uploadControllerUploadAvatar({
        formData,
    }: {
        formData: {
            /**
             * Avatar file (max 2MB)
             */
            file?: Blob;
        },
    }): CancelablePromise<UploadResponseDto> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/upload/avatar',
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * Upload card template image
     * @returns UploadResponseDto
     * @throws ApiError
     */
    public static uploadControllerUploadCardTemplate({
        formData,
    }: {
        formData: {
            /**
             * Template image file
             */
            file?: Blob;
        },
    }): CancelablePromise<UploadResponseDto> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/upload/card-template',
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * Upload business logo
     * @returns UploadResponseDto
     * @throws ApiError
     */
    public static uploadControllerUploadBusinessLogo({
        formData,
    }: {
        formData: {
            /**
             * Logo file
             */
            file?: Blob;
        },
    }): CancelablePromise<UploadResponseDto> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/upload/business-logo',
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * Delete file from Cloudinary
     * @returns any
     * @throws ApiError
     */
    public static uploadControllerDeleteFile({
        publicId,
    }: {
        publicId: string,
    }): CancelablePromise<{
        success?: boolean;
        message?: string;
    }> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/upload/{publicId}',
            path: {
                'publicId': publicId,
            },
        });
    }
    /**
     * Delete multiple files from Cloudinary
     * @returns any
     * @throws ApiError
     */
    public static uploadControllerDeleteMultipleFiles({
        requestBody,
    }: {
        requestBody: {
            /**
             * Danh sách public IDs cần xóa
             */
            publicIds?: Array<string>;
        },
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/upload/multiple/batch',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get file information from Cloudinary
     * @returns any
     * @throws ApiError
     */
    public static uploadControllerGetFileInfo({
        publicId,
    }: {
        publicId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/upload/info/{publicId}',
            path: {
                'publicId': publicId,
            },
        });
    }
    /**
     * Get transformed URL for image
     * @returns any
     * @throws ApiError
     */
    public static uploadControllerGetTransformedUrl({
        publicId,
        width,
        height,
        crop,
        quality,
        format,
    }: {
        publicId: string,
        width: number,
        height: number,
        crop: string,
        quality: string,
        format: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/upload/transform/{publicId}',
            path: {
                'publicId': publicId,
            },
            query: {
                'width': width,
                'height': height,
                'crop': crop,
                'quality': quality,
                'format': format,
            },
        });
    }
    /**
     * Get responsive URLs for different breakpoints
     * @returns any
     * @throws ApiError
     */
    public static uploadControllerGetResponsiveUrls({
        publicId,
    }: {
        publicId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/upload/responsive/{publicId}',
            path: {
                'publicId': publicId,
            },
        });
    }
}
