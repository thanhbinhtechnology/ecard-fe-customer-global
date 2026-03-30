/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateServiceItemDto } from './CreateServiceItemDto';
export type CreateOrderDto = {
    /**
     * Customer-Business relationship ID
     */
    customerBsId: string;
    /**
     * Order status
     */
    status?: CreateOrderDto.status;
    /**
     * Total amount (auto-calculated if not provided)
     */
    totalAmount?: number;
    /**
     * List of services in this order
     */
    services?: Array<CreateServiceItemDto>;
};
export namespace CreateOrderDto {
    /**
     * Order status
     */
    export enum status {
        DRAFT = 'draft',
        CONFIRMED = 'confirmed',
        COMPLETED = 'completed',
        CANCELLED = 'cancelled',
    }
}

