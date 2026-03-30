/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateEmployeeDto } from '../models/CreateEmployeeDto';
import type { ForgotPasswordDto } from '../models/ForgotPasswordDto';
import type { LoginDto } from '../models/LoginDto';
import type { RefreshTokenDto } from '../models/RefreshTokenDto';
import type { RegisterBusinessDto } from '../models/RegisterBusinessDto';
import type { RegisterCustomerDto } from '../models/RegisterCustomerDto';
import type { ResetPasswordDto } from '../models/ResetPasswordDto';
import type { VerifyEmailDto } from '../models/VerifyEmailDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AuthenticationService {
    /**
     * Đăng ký tài khoản khách hàng
     * @returns any Đăng ký thành công
     * @throws ApiError
     */
    public static authControllerRegisterCustomer({
        requestBody,
    }: {
        requestBody: RegisterCustomerDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/register/customer',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                409: `Email đã được sử dụng`,
                429: `Quá nhiều yêu cầu đăng ký. Vui lòng thử lại sau`,
            },
        });
    }
    /**
     * Admin tạo tài khoản doanh nghiệp
     * @returns any Tạo tài khoản thành công
     * @throws ApiError
     */
    public static authControllerRegisterBusiness({
        requestBody,
    }: {
        requestBody: RegisterBusinessDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/register/business',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                409: `Email đã được sử dụng`,
            },
        });
    }
    /**
     * Doanh nghiệp tạo tài khoản nhân viên
     * @returns any Tạo tài khoản nhân viên thành công
     * @throws ApiError
     */
    public static authControllerCreateEmployee({
        requestBody,
    }: {
        requestBody: CreateEmployeeDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/create-employee',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                403: `Không có quyền truy cập`,
                409: `Email đã được sử dụng`,
            },
        });
    }
    /**
     * Đăng nhập
     * @returns any Đăng nhập thành công
     * @throws ApiError
     */
    public static authControllerLogin({
        requestBody,
    }: {
        requestBody: LoginDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/login',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                401: `Thông tin đăng nhập không hợp lệ`,
                429: `Quá nhiều lần đăng nhập. Vui lòng thử lại sau`,
            },
        });
    }
    /**
     * Xác thực email
     * @returns any Xác thực thành công
     * @throws ApiError
     */
    public static authControllerVerifyEmail({
        requestBody,
    }: {
        requestBody: VerifyEmailDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/verify-email',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Token không hợp lệ hoặc đã hết hạn`,
            },
        });
    }
    /**
     * Quên mật khẩu
     * @returns any Email đặt lại mật khẩu đã được gửi
     * @throws ApiError
     */
    public static authControllerForgotPassword({
        requestBody,
    }: {
        requestBody: ForgotPasswordDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/forgot-password',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                429: `Quá nhiều yêu cầu. Vui lòng thử lại sau`,
            },
        });
    }
    /**
     * Đặt lại mật khẩu
     * @returns any Đặt lại mật khẩu thành công
     * @throws ApiError
     */
    public static authControllerResetPassword({
        requestBody,
    }: {
        requestBody: ResetPasswordDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/reset-password',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Token không hợp lệ hoặc đã hết hạn`,
            },
        });
    }
    /**
     * Làm mới access token
     * @returns any Token mới đã được tạo
     * @throws ApiError
     */
    public static authControllerRefreshToken({
        requestBody,
    }: {
        requestBody: RefreshTokenDto,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/auth/refresh',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                401: `Refresh token không hợp lệ`,
            },
        });
    }
    /**
     * Đăng nhập bằng Google
     * @returns any
     * @throws ApiError
     */
    public static authControllerGoogleAuth(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/auth/google',
        });
    }
    /**
     * Google OAuth callback
     * @returns any
     * @throws ApiError
     */
    public static authControllerGoogleAuthCallback(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/auth/google/callback',
        });
    }
}
