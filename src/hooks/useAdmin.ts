import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/stores/store';
import { registerBusinessAsync } from '@/stores/authSlice';
import { RegisterBusinessDto } from '@/lib/api/models/RegisterBusinessDto';

export const useAdmin = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, isLoading, error } = useSelector((state: RootState) => state.auth);

  const isAdmin = user?.role?.toUpperCase() === 'ADMIN';

  const registerBusiness = async (data: RegisterBusinessDto) => {
    if (!isAdmin) {
      throw new Error('Bạn không có quyền thực hiện thao tác này');
    }

    const result = await dispatch(registerBusinessAsync(data));
    if (registerBusinessAsync.fulfilled.match(result)) {
      return result.payload;
    }
    throw new Error(error || 'Failed to register business');
  };

  return {
    isAdmin,
    registerBusiness,
    isLoading,
    error,
  };
};