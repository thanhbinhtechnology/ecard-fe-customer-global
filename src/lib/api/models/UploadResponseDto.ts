/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UploadResponseDto = {
    /**
     * URL của file đã upload
     */
    url: string;
    /**
     * Public ID trên Cloudinary
     */
    publicId: string;
    /**
     * Tên file gốc
     */
    fileName: string;
    /**
     * Kích thước file (bytes)
     */
    fileSize: number;
    /**
     * Định dạng file
     */
    format: string;
    /**
     * Chiều rộng (nếu là ảnh)
     */
    width: number;
    /**
     * Chiều cao (nếu là ảnh)
     */
    height: number;
    /**
     * Loại resource
     */
    resourceType: string;
    /**
     * Thời gian tạo
     */
    createdAt: string;
};

