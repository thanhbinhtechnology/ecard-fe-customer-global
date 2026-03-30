/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateServiceDto = {
    /**
     * Order ID
     */
    orderId: string;
    /**
     * Customer-Business relationship ID
     */
    customerBsId?: string;
    /**
     * Template ID
     */
    templateId?: string;
    /**
     * Service type
     */
    serviceType: CreateServiceDto.serviceType;
    /**
     * Service name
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
    /**
     * Service status
     */
    status?: CreateServiceDto.status;
};
export namespace CreateServiceDto {
    /**
     * Service type
     */
    export enum serviceType {
        CARD_DIGITAL = 'card_digital',
        CARD_PRINT = 'card_print',
        VIDEO_CARD = 'video_card',
        CUSTOM = 'custom',
    }
    /**
     * Service status
     */
    export enum status {
        DESIGNING = 'designing',
        APPROVED = 'approved',
        DELIVERED = 'delivered',
        CANCELLED = 'cancelled',
    }
}

