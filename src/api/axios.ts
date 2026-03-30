import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from "axios";

export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 60000,
});

let storeRef: typeof import("@/stores/store") | null = null;
let authActionsRef: typeof import("@/stores/authSlice") | null = null;

const getStore = async () => {
  if (!storeRef) {
    storeRef = await import("@/stores/store");
  }
  return storeRef.store;
};

const getAuthActions = async () => {
  if (!authActionsRef) {
    authActionsRef = await import("@/stores/authSlice");
  }
  return authActionsRef;
};

// Flag để tránh nhiều request refresh token cùng lúc
let isRefreshing = false;
let failedQueue: Array<{
  onSuccess: (token: string) => void;
  onFailed: (error: AxiosError) => void;
}> = [];

const processQueue = (error: AxiosError | null, token: string | null = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.onFailed(error);
    } else {
      prom.onSuccess(token!);
    }
  });
  
  isRefreshing = false;
  failedQueue = [];
};

// Request Interceptor
axiosInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const store = await getStore();
    const token = store.getState().auth.accessToken;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    // Nếu status 401 và chưa retry
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // Nếu đang refresh token, thêm request vào queue
        return new Promise((onSuccess, onFailed) => {
          failedQueue.push({ onSuccess, onFailed });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token as string}`;
            return axiosInstance(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const store = await getStore();
        const { logout, updateAccessToken, updateRefreshToken } = await getAuthActions();
        const refreshToken = store.getState().auth.refreshToken;

        if (!refreshToken) {
          throw new Error('No refresh token');
        }

        // Gọi API refresh token
        const response = await axiosInstance.post('/api/v1/auth/refresh', { refreshToken });
        const payload = response.data?.data ?? response.data;
        const { accessToken, refreshToken: newRefreshToken } = payload || {};

        // Cập nhật token trong Redux store
        store.dispatch(updateAccessToken(accessToken));
        store.dispatch(updateRefreshToken(newRefreshToken));

        // Cập nhật authorization header cho request gốc
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        processQueue(null, accessToken);

        // Retry request gốc với token mới
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        const store = await getStore();
        const { logout } = await getAuthActions();
        store.dispatch(logout());
        processQueue(refreshError as AxiosError, null);
        
        // Đăng xuất người dùng
        store.dispatch(logout());
        
        // Redirect về login
        if (typeof window !== 'undefined') {
          window.location.href = '/studio/auth';
        }

        return Promise.reject(refreshError);
      }
    }

    // 403 - Forbidden
    if (error.response?.status === 403) {
      const store = await getStore();
      const { logout } = await getAuthActions();
      store.dispatch(logout());
      if (typeof window !== 'undefined') {
        window.location.href = '/studio/auth';
      }
    }

    return Promise.reject(error);
  }
);
