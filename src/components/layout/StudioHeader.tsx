'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useAppSelector, useAppDispatch } from '@/hooks/useRedux';
import { logout as logoutAction } from '@/stores/authSlice';
import { useRouter } from 'next/navigation';
import { useStudioShell } from '@/components/layout/StudioShellContext';

export default function StudioHeader({ title }: { title: string }) {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const shell = useStudioShell();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    setOpen(false);
    dispatch(logoutAction());
    router.push('/studio/auth');
  };

  const initials = (name?: string, email?: string) => {
    const source = name?.trim() || email?.trim() || 'U';
    const parts = source.split(' ');
    if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
    return source[0]?.toUpperCase() || 'U';
  };

  return (
    <div className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          {shell && (
            <button
              type="button"
              onClick={() => shell.toggleMobileNav()}
              className="lg:hidden shrink-0 size-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50"
              aria-label="Mở menu điều hướng"
              aria-expanded={shell.mobileNavOpen}
            >
              <span className="material-symbols-outlined text-[22px]">menu</span>
            </button>
          )}
          <Link href="/studio/dashboard" className="flex items-center gap-2 min-w-0">
            <div className="size-9 shrink-0 bg-primary/10 text-primary rounded-lg border border-gray-200 flex items-center justify-center">
              <span className="material-symbols-outlined">dashboard</span>
            </div>
            <span className="text-sm font-bold text-gray-700 truncate">{title || 'Dashboard'}</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {/* <button className="size-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-primary transition-colors" aria-label="Notifications">
            <span className="material-symbols-outlined">notifications</span>
          </button> */}

          {isAuthenticated && user ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setOpen((o) => !o)}
                className="flex items-center gap-3 px-2 lg:px-3 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50"
                aria-haspopup="menu"
                aria-expanded={open}
                aria-label="Tài khoản"
              >
                <div className="size-8 shrink-0 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center border border-gray-200">
                  {initials(user.fullName, user.email)}
                </div>
                <div className="hidden lg:flex flex-col items-start min-w-0 text-left">
                  <span className="text-sm font-bold text-text-main leading-none truncate max-w-[10rem]">
                    {user.fullName || user.email}
                  </span>
                  <span className="text-xs text-gray-500 leading-none truncate max-w-[10rem]">{user.role}</span>
                </div>
                <span className="material-symbols-outlined text-gray-500 hidden lg:inline">expand_more</span>
              </button>

              {open && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden"
                >
                  <div className="lg:hidden px-4 py-3 border-b border-gray-100 bg-gray-50/80">
                    <p className="text-sm font-bold text-text-main truncate">{user.companyName || '—'}</p>
                    <p className="text-xs text-gray-500 truncate mt-0.5">{user.email}</p>
                    {user.role ? <p className="text-xs text-gray-500 mt-1">{user.role}</p> : null}
                  </div>
                  <Link href="/studio/profile" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50" role="menuitem">
                    <span className="material-symbols-outlined">account_circle</span>
                    Hồ sơ
                  </Link>
                  <div className="h-px bg-gray-100" />
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50"
                    role="menuitem"
                  >
                    <span className="material-symbols-outlined">logout</span>
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/studio/auth"
                className="hidden md:flex items-center justify-center rounded-xl h-9 px-3 bg-white border border-gray-200 text-sm font-bold hover:bg-gray-50"
              >
                Log In
              </Link>
              <Link 
                href="/studio/auth"
                className="flex items-center justify-center rounded-xl h-9 px-3 bg-primary text-white text-sm font-bold hover:brightness-105 shadow-sm"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
