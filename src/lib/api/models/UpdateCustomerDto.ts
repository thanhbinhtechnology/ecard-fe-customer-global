/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UpdateCustomerDto = {
    /**
     * Họ và tên
     */
    fullName?: string;
    /**
     * Số điện thoại
     */
    phone?: string;
    /**
     * Avatar
     */
    avatar?: string;
    /**
     * Địa chỉ
     */
    address?: string;
    /**
     * Ngày sinh
     */
    dateOfBirth?: string;
    /**
     * Giới tính
     */
    gender?: UpdateCustomerDto.gender;
    /**
     * Trạng thái hoạt động
     */
    isActive?: boolean;
};
export namespace UpdateCustomerDto {
    /**
     * Giới tính
     */
    export enum gender {
        MALE = 'male',
        FEMALE = 'female',
        OTHER = 'other',
    }
}

