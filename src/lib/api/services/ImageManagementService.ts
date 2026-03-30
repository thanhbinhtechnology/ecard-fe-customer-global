/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UpdateImageDto } from '../models/UpdateImageDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ImageManagementService {
    /**
     * Upload ảnh cho khách hàng
     * @returns any Upload thành công
     * @throws ApiError
     */
    public static imageManagementControllerUploadImage({
        formData,
    }: {
        formData: {
            file: Blob;
            /**
             * ID doanh nghiệp (bắt buộc khi Admin upload)
             */
            businessId?: string;
            /**
             * ID khách hàng thuộc doanh nghiệp
             */
            customerBsId?: string;
            /**
             * ID thiệp khách hàng
             */
            cardId?: string;
            /**
             * Mô tả ảnh
             */
            description?: string;
            /**
             * Tags để phân loại
             */
            tags?: Array<string>;
            /**
             * Folder lưu trữ
             */
            folder?: string;
        },
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/images/upload',
            formData: formData,
            mediaType: 'multipart/form-data',
            errors: {
                400: `File không hợp lệ`,
                404: `Không tìm thấy khách hàng`,
            },
        });
    }
    /**
     * Upload nhiều ảnh cùng lúc (tối đa 10 ảnh)
     * @returns any Upload thành công
     * @throws ApiError
     */
    public static imageManagementControllerUploadMultipleImages({
        formData,
    }: {
        formData: {
            files: Array<Blob>;
            /**
             * ID doanh nghiệp (bắt buộc khi Admin upload)
             */
            businessId?: string;
            /**
             * ID khách hàng thuộc doanh nghiệp
             */
            customerBsId?: string;
            /**
             * ID thiệp khách hàng
             */
            cardId?: string;
            /**
             * Mô tả chung cho tất cả ảnh
             */
            description?: string;
            /**
             * Tags phân cách bằng dấu phẩy (áp dụng cho tất cả ảnh)
             */
            tags?: string;
            /**
             * Folder lưu trữ
             */
            folder?: string;
        },
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/images/upload-multiple',
            formData: formData,
            mediaType: 'multipart/form-data',
            errors: {
                400: `File không hợp lệ hoặc quá 10 ảnh`,
            },
        });
    }
    /**
     * Lấy danh sách ảnh
     * Admin xem tất cả, Business/Employee chỉ xem ảnh của doanh nghiệp mình
     * @returns any Lấy danh sách thành công
     * @throws ApiError
     */
    public static imageManagementControllerFindAll({
        search,
        customerBsId,
        cardId,
        tag,
        folder,
        page = 1,
        limit = 20,
    }: {
        /**
         * Tìm kiếm theo tên file hoặc mô tả
         */
        search?: string,
        /**
         * Lọc theo ID khách hàng
         */
        customerBsId?: string,
        /**
         * Lọc theo ID thiệp
         */
        cardId?: string,
        /**
         * Lọc theo tag
         */
        tag?: string,
        /**
         * Lọc theo folder
         */
        folder?: string,
        /**
         * Số trang
         */
        page?: number,
        /**
         * Số bản ghi mỗi trang
         */
        limit?: number,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/images',
            query: {
                'search': search,
                'customerBsId': customerBsId,
                'cardId': cardId,
                'tag': tag,
                'folder': folder,
                'page': page,
                'limit': limit,
            },
        });
    }
    /**
     * Lấy tất cả ảnh của một khách hàng
     * @returns any Lấy danh sách thành công
     * @throws ApiError
     */
    public static imageManagementControllerFindByCustomer({
        customerBsId,
    }: {
        customerBsId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/images/customer/{customerBsId}',
            path: {
                'customerBsId': customerBsId,
            },
            errors: {
                403: `Không có quyền truy cập`,
                404: `Không tìm thấy khách hàng`,
            },
        });
    }
    /**
     * Lấy tất cả ảnh theo cardId
     * @returns any Lấy danh sách thành công
     * @throws ApiError
     */
    public static imageManagementControllerFindByCardId({
        cardId,
    }: {
        cardId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/images/card/{cardId}',
            path: {
                'cardId': cardId,
            },
            errors: {
                403: `Không có quyền truy cập`,
                404: `Không tìm thấy ảnh với cardId này`,
            },
        });
    }
    /**
     * Thống kê ảnh của doanh nghiệp
     * @returns any Lấy thống kê thành công
     * @throws ApiError
     */
    public static imageManagementControllerGetStats(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/images/stats',
        });
    }
    /**
     * Xem chi tiết ảnh
     * @returns any Lấy thông tin thành công
     * @throws ApiError
     */
    public static imageManagementControllerFindOne({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/images/{id}',
            path: {
                'id': id,
            },
            errors: {
                403: `Không có quyền truy cập`,
                404: `Không tìm thấy ảnh`,
            },
        });
    }
    /**
     * Cập nhật metadata của ảnh
     * @returns any Cập nhật thành công
     * @throws ApiError
     */
    public static imageManagementControllerUpdate({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: UpdateImageDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/images/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                403: `Không có quyền truy cập`,
                404: `Không tìm thấy ảnh`,
            },
        });
    }
    /**
     * Xóa ảnh
     * Xóa ảnh khỏi database và Cloudinary
     * @returns any Xóa thành công
     * @throws ApiError
     */
    public static imageManagementControllerRemove({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/images/{id}',
            path: {
                'id': id,
            },
            errors: {
                403: `Không có quyền truy cập`,
                404: `Không tìm thấy ảnh`,
            },
        });
    }
}
