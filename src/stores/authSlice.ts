import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AuthenticationService } from '@/lib/api/services/AuthenticationService';
import { LoginDto } from '@/lib/api/models/LoginDto';
import { RegisterCustomerDto } from '@/lib/api/models/RegisterCustomerDto';
import { RegisterBusinessDto } from '@/lib/api/models/RegisterBusinessDto';
import { ApiError } from '@/lib/api/core/ApiError';

interface User {
  id: string;
  email: string;
  role: 'ADMIN' | 'BUSINESS' | 'CUSTOMER' | 'EMPLOYEE' | 'admin' | 'business' | 'customer' | 'employee';
  slug?: string;
  businessId?: string;
  companyName?: string;
  fullName?: string;
}

const normalizeUserRole = (role?: string) => {
  if (!role) return role;
  return role.toUpperCase();
};

const normalizeUser = (user?: User | null): User | null => {
  if (!user) {
    return null;
  }

  return {
    ...user,
    role: normalizeUserRole(user.role) as User['role'],
  };
};

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

// Async thunks
export const loginAsync = createAsyncThunk(
  'auth/login',
  async (credentials: LoginDto, { rejectWithValue }) => {
    try {
      const response = await AuthenticationService.authControllerLogin({
        requestBody: credentials,
      });
      return response;
    } catch (error) {
      if (error instanceof ApiError) {
        return rejectWithValue(error.body?.message || 'Đăng nhập thất bại');
      }
      return rejectWithValue('Đã xảy ra lỗi');
    }
  }
);

export const registerCustomerAsync = createAsyncThunk(
  'auth/registerCustomer',
  async (data: RegisterCustomerDto, { rejectWithValue }) => {
    try {
      const response = await AuthenticationService.authControllerRegisterCustomer({
        requestBody: data,
      });
      return response;
    } catch (error) {
      if (error instanceof ApiError) {
        return rejectWithValue(error.body?.message || 'Đăng ký thất bại');
      }
      return rejectWithValue('Đã xảy ra lỗi');
    }
  }
);

export const registerBusinessAsync = createAsyncThunk(
  'auth/registerBusiness',
  async (data: RegisterBusinessDto, { rejectWithValue }) => {
    try {
      const response = await AuthenticationService.authControllerRegisterBusiness({
        requestBody: data,
      });
      return response;
    } catch (error) {
      if (error instanceof ApiError) {
        return rejectWithValue(error.body?.message || 'Đăng ký doanh nghiệp thất bại');
      }
      return rejectWithValue('Đã xảy ra lỗi');
    }
  }
);

export const verifyEmailAsync = createAsyncThunk(
  'auth/verifyEmail',
  async (token: string, { rejectWithValue }) => {
    try {
      const response = await AuthenticationService.authControllerVerifyEmail({
        requestBody: { token },
      });
      return response;
    } catch (error) {
      if (error instanceof ApiError) {
        return rejectWithValue(error.body?.message || 'Xác thực email thất bại');
      }
      return rejectWithValue('Đã xảy ra lỗi');
    }
  }
);

// Refresh token async thunk
export const refreshTokenAsync = createAsyncThunk(
  'auth/refreshToken',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { auth: AuthState };
      const refreshToken = state.auth.refreshToken;

      if (!refreshToken) {
        return rejectWithValue('Không tìm thấy refresh token');
      }

      const response = await AuthenticationService.authControllerRefreshToken({
        requestBody: { refreshToken },
      });
      
      return response;
    } catch (error) {
      if (error instanceof ApiError) {
        return rejectWithValue(error.body?.message || 'Làm mới token thất bại');
      }
      return rejectWithValue('Đã xảy ra lỗi');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; accessToken: string; refreshToken?: string }>
    ) => {
      state.user = normalizeUser(action.payload.user);
      state.accessToken = action.payload.accessToken;
      if (action.payload.refreshToken) {
        state.refreshToken = action.payload.refreshToken;
      }
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    updateAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
    },
    updateRefreshToken: (state, action: PayloadAction<string>) => {
      state.refreshToken = action.payload;
    }
  },
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(loginAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        // API wraps data in a response object
        const data = action.payload.data || action.payload;
        state.user = normalizeUser(data.user);
        state.accessToken = data.accessToken;
        state.refreshToken = data.refreshToken;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Register Customer
    builder
      .addCase(registerCustomerAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerCustomerAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        // API wraps data in a response object
        const data = action.payload.data || action.payload;
        // Nếu API trả về token ngay sau khi đăng ký
        if (data.accessToken) {
          state.user = normalizeUser(data.user);
          state.accessToken = data.accessToken;
          state.refreshToken = data.refreshToken;
          state.isAuthenticated = true;
        }
        state.error = null;
      })
      .addCase(registerCustomerAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Register Business (Admin only)
    builder
      .addCase(registerBusinessAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerBusinessAsync.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(registerBusinessAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Verify Email
    builder
      .addCase(verifyEmailAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(verifyEmailAsync.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(verifyEmailAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Refresh Token
    builder
      .addCase(refreshTokenAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(refreshTokenAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.accessToken = action.payload.accessToken;
        // Một số API cũng trả về refreshToken mới
        if (action.payload.refreshToken) {
          state.refreshToken = action.payload.refreshToken;
        }
        state.error = null;
      })
      .addCase(refreshTokenAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        // Logout khi refresh token thất bại
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.isAuthenticated = false;
      });
  },
});

export const { setCredentials, logout, clearError, updateAccessToken, updateRefreshToken } = authSlice.actions;
export default authSlice.reducer;