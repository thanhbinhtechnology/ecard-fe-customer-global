/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateCustomerBusinessDto = {
    /**
     * Customer ID to link (optional)
     */
    customerId?: string;
    /**
     * Customer name
     */
    name?: string;
    /**
     * Customer phone number
     */
    phoneNumber?: string;
    /**
     * Note about this customer relationship
     */
    note?: string;
    /**
     * Customer source/origin
     */
    source?: CreateCustomerBusinessDto.source;
};
export namespace CreateCustomerBusinessDto {
    /**
     * Customer source/origin
     */
    export enum source {
        FACEBOOK = 'facebook',
        WEBSITE = 'website',
        WALK_IN = 'walk_in',
        REFERRAL = 'referral',
        OTHER = 'other',
    }
}

