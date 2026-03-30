import { useCallback, useState } from 'react';
import { AxiosError } from 'axios';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: any | null;
}

interface UseApiOptions {
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
  immediate?: boolean;
}

export const useApi = <T = any>(
  apiFunction: (...args: any[]) => Promise<T>,
  options: UseApiOptions = {}
): [UseApiState<T>, (...args: any[]) => Promise<T | undefined>] => {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (...args: any[]) => {
      setState({ data: null, loading: true, error: null });
      try {
        const result = await apiFunction(...args);
        setState({ data: result, loading: false, error: null });
        options.onSuccess?.(result);
        return result;
      } catch (error) {
        const errorData = error instanceof AxiosError
          ? error.response?.data || error.message
          : error;
        setState({ data: null, loading: false, error: errorData });
        options.onError?.(errorData);
      }
    },
    [apiFunction, options]
  );

  return [state, execute];
};

export default useApi;
