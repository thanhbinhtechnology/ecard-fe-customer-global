/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateServiceItemDto = {
    /**
     * Template ID to use for this service
     */
    templateId?: string;
    /**
     * Type of service
     */
    serviceType: CreateServiceItemDto.serviceType;
    /**
     * Custom service name
     */
    name?: string;
    /**
     * Price per unit
     */
    price?: number;
    /**
     * Quantity
     */
    quantity: number;
};
export namespace CreateServiceItemDto {
    /**
     * Type of service
     */
    export enum serviceType {
        CARD_DIGITAL = 'card_digital',
        CARD_PRINT = 'card_print',
        VIDEO_CARD = 'video_card',
        CUSTOM = 'custom',
    }
}

