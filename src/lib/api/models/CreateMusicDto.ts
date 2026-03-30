/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateMusicDto = {
    /**
     * Business ID (required for ADMIN role, auto-detected for BUSINESS/EMPLOYEE)
     */
    businessId?: string;
    /**
     * Customer Business ID
     */
    customerBsId?: string;
    /**
     * Music URL (auto-generated if uploading file)
     */
    urlMusic?: string;
    /**
     * Music name
     */
    name?: string;
    /**
     * Music description
     */
    description?: string;
    /**
     * Tags (can be comma-separated string or array)
     */
    tags?: Array<string>;
    /**
     * Folder in Cloudinary storage
     */
    folder?: string;
};

