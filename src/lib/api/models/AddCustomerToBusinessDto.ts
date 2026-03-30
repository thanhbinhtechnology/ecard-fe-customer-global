/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type AddCustomerToBusinessDto = {
    /**
     * Customer ID to link
     */
    customerId?: string;
    /**
     * Ghi chú
     */
    note?: string;
    /**
     * Nguồn khách hàng
     */
    source?: AddCustomerToBusinessDto.source;
};
export namespace AddCustomerToBusinessDto {
    /**
     * Nguồn khách hàng
     */
    export enum source {
        FACEBOOK = 'facebook',
        WEBSITE = 'website',
        WALK_IN = 'walk_in',
        REFERRAL = 'referral',
        OTHER = 'other',
    }
}

