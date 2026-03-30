/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UploadResponseDto } from './UploadResponseDto';
export type MultipleUploadResponseDto = {
    files: Array<UploadResponseDto>;
    /**
     * Số file upload thành công
     */
    successCount: number;
    /**
     * Số file upload thất bại
     */
    failedCount: number;
    /**
     * Danh sách lỗi nếu có
     */
    errors?: Array<string>;
};

