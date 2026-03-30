/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateCustomerDto = {
    /**
     * Email
     */
    email: string;
    /**
     * Mật khẩu
     */
    password: string;
    /**
     * Họ và tên
     */
    fullName: string;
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
    gender?: CreateCustomerDto.gender;
};
export namespace CreateCustomerDto {
    /**
     * Giới tính
     */
    export enum gender {
        MALE = 'male',
        FEMALE = 'female',
        OTHER = 'other',
    }
}

