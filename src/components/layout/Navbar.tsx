'use client';

import Link from 'next/link';
import { useAppSelector, useAppDispatch } from '@/hooks/useRedux';
import { logout as logoutAction } from '@/stores/authSlice';
import { useRouter } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';

interface NavbarProps {
  transparent?: boolean;
}

export default function Navbar({ transparent }: NavbarProps) {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const router = useRouter();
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
    <div className={`sticky top-0 z-50 w-full ${transparent ? 'bg-transparent' : 'bg-white/90 backdrop-blur-md border-b border-gray-100'}`}>
      <div className="layout-container flex justify-center">
        <div className="flex max-w-[1280px] w-full items-center justify-between px-4 py-3 md:px-10">
          <Link href="/" className="flex items-center gap-2">
            <div className="text-primary">
              <span className="material-symbols-outlined text-3xl icon-filled">diamond</span>
            </div>
            <h2 className="text-lg font-bold leading-tight tracking-tight">Thiệp Thanh Bình</h2>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/gallery" className="text-sm font-medium hover:text-primary transition-colors">Templates</Link>
            <Link href="/pricing" className="text-sm font-medium hover:text-primary transition-colors">Pricing</Link>
            <button className="text-sm font-medium hover:text-primary transition-colors">Features</button>
            <button className="text-sm font-medium hover:text-primary transition-colors">Inspiration</button>
          </div>
          {isAuthenticated && user ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setOpen((o) => !o)}
                className="flex items-center gap-3 px-3 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50"
                aria-haspopup="menu"
                aria-expanded={open}
              >
                <div className="size-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center border border-gray-200">
                  {initials(user.fullName, user.email)}
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-sm font-bold text-text-main leading-none">{user.fullName || user.email}</span>
                  <span className="text-xs text-gray-500 leading-none">{user.role}</span>
                </div>
                <span className="material-symbols-outlined text-gray-500">expand_more</span>
              </button>
              {open && (
                <div role="menu" className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                  <Link href="/studio/profile" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50" role="menuitem">
                    <span className="material-symbols-outlined">account_circle</span>
                    Hồ sơ
                  </Link>
                  <Link href="/studio/dashboard" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50" role="menuitem">
                    <span className="material-symbols-outlined">dashboard</span>
                    Studio
                  </Link>
                  <div className="h-px bg-gray-100" />
                  <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50" role="menuitem">
                    <span className="material-symbols-outlined">logout</span>
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex gap-2">
              <Link
                href="/studio/auth"
                className="hidden md:flex cursor-pointer items-center justify-center rounded-xl h-10 px-4 bg-transparent border border-gray-200 hover:bg-gray-100 text-sm font-bold transition-colors"
              >
                Log In
              </Link>
              <Link 
                href="/studio/auth"
                className="flex cursor-pointer items-center justify-center rounded-xl h-10 px-4 bg-primary text-white text-sm font-bold hover:brightness-105 transition-all shadow-sm"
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
