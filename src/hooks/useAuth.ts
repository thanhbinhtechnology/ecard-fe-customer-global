import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { AppDispatch, RootState } from '@/stores/store';
import {
  loginAsync,
  registerCustomerAsync,
  logout as logoutAction,
  clearError as clearErrorAction,
} from '@/stores/authSlice';
import { AuthenticationService } from '@/lib/api/services/AuthenticationService';
import { LoginDto } from '@/lib/api/models/LoginDto';
import { ForgotPasswordDto } from '@/lib/api/models/ForgotPasswordDto';
import { RegisterCustomerDto } from '@/lib/api/models/RegisterCustomerDto';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { user, accessToken, isAuthenticated, isLoading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const login = async (credentials: LoginDto) => {
    const result = await dispatch(loginAsync(credentials));
    if (loginAsync.fulfilled.match(result)) {
      router.push('/studio/templates');
    }

    return result.payload;
  };

  const registerCustomer = async (data: RegisterCustomerDto) => {
    const result = await dispatch(registerCustomerAsync(data));
    if (registerCustomerAsync.fulfilled.match(result)) {
      return result.payload;
    }
    throw new Error(error || 'Registration failed');
  };

  const forgotPassword = async (data: ForgotPasswordDto) => {
    return AuthenticationService.authControllerForgotPassword({ requestBody: data });
  };

  const logout = () => {
    dispatch(logoutAction());
    router.push('/studio/auth');
  };

  const clearError = () => {
    dispatch(clearErrorAction());
  };

  return {
    user,
    accessToken,
    isAuthenticated,
    isLoading,
    error,
    login,
    registerCustomer,
    forgotPassword,
    logout,
    clearError,
  };
};
