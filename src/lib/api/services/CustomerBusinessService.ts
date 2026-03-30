/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateCustomerBusinessDto } from '../models/CreateCustomerBusinessDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CustomerBusinessService {
    /**
     * Liên kết customer với business
     * @returns any
     * @throws ApiError
     */
    public static customerBusinessControllerLinkCustomerToBusiness({
        requestBody,
    }: {
        requestBody: CreateCustomerBusinessDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customer-business',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Lấy danh sách customers của business
     * @returns any
     * @throws ApiError
     */
    public static customerBusinessControllerGetCustomersOfBusiness({
        businessId,
    }: {
        businessId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/businesses/{businessId}/customers',
            path: {
                'businessId': businessId,
            },
        });
    }
}
