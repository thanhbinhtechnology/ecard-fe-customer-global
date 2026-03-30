'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAppSelector } from '@/hooks/useRedux';
import { StudioShellProvider } from '@/components/layout/StudioShellContext';

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const isAuthRoute = pathname?.startsWith('/studio/auth');

  useEffect(() => {
    // Chỉ chặn các route studio khác auth
    if (!isAuthRoute && !isAuthenticated) {
      router.push('/studio/auth');
    }
  }, [isAuthRoute, isAuthenticated, router]);

  // Cho phép render trang auth ngay cả khi chưa đăng nhập
  if (!isAuthRoute && !isAuthenticated) {
    return null;
  }

  return <StudioShellProvider>{children}</StudioShellProvider>;
}
