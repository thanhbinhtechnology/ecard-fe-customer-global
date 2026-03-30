'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { useStudioShell } from '@/components/layout/StudioShellContext';
import { useAppSelector } from '@/hooks/useRedux';
import { cn } from '@/lib/utils';

const menuItems = [
  // { path: '/studio/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { path: '/studio/templates', label: 'Mẫu thiệp', icon: 'style' },
  { path: '/studio/cards', label: 'Danh sách thiệp', icon: 'drafts' },
];

const adminMenuItems = [
  { path: '/studio/admin/manage-business', label: 'Danh sách doanh nghiệp', icon: 'apartment' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useAppSelector((state) => state.auth);
  const isAdmin = user?.role?.toUpperCase() === 'ADMIN';
  const shell = useStudioShell();
  const mobileOpen = shell?.mobileNavOpen ?? false;
  const closeMobileNav = shell?.closeMobileNav;
  const closeMobile = () => closeMobileNav?.();

  // Chỉ đóng khi đổi route. Không deps vào `shell` — object context đổi mỗi khi mobileNavOpen đổi
  // nên sẽ gọi close ngay sau khi mở menu.
  useEffect(() => {
    closeMobileNav?.();
  }, [pathname, closeMobileNav]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const nav = (opts: { onNavigate?: () => void; showClose?: boolean }) => (
    <div className="flex flex-col p-6 gap-6 h-full overflow-y-auto">
      <div className="flex items-start justify-between gap-2">
        <Link
          href="/"
          className="flex gap-3 items-center min-w-0"
          onClick={opts.onNavigate}
        >
          <div className="size-10 shrink-0 bg-primary/10 rounded-lg flex items-center justify-center text-primary border border-gray-200">
            <span className="material-symbols-outlined icon-filled">dashboard</span>
          </div>
          <div className="flex flex-col min-w-0">
            <h1 className="text-text-main text-lg font-bold leading-normal truncate">Thiệp Thanh Bình</h1>
            <p className="text-gray-400 text-xs font-normal">Quản lý doanh nghiệp</p>
          </div>
        </Link>
        {opts.showClose && (
          <button
            type="button"
            onClick={opts.onNavigate}
            className="shrink-0 size-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50"
            aria-label="Đóng menu"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        )}
      </div>

      <nav className="flex flex-col gap-1">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            onClick={opts.onNavigate}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors group ${
              pathname === item.path
                ? 'bg-primary/10 text-primary font-bold border border-primary/20'
                : 'hover:bg-gray-50 text-gray-600 border border-transparent'
            }`}
          >
            <span
              className={`material-symbols-outlined text-[22px] ${pathname === item.path ? 'icon-filled' : ''}`}
            >
              {item.icon}
            </span>
            <span className="text-sm">{item.label}</span>
          </Link>
        ))}

        {isAdmin && (
          <>
            <div className="mt-4 mb-1 px-4 text-[11px] font-semibold tracking-wide uppercase text-gray-400">
              Quản trị hệ thống
            </div>

            {adminMenuItems.map((item) => {
              const isActive = pathname === item.path || pathname.startsWith(`${item.path}/`);

              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={opts.onNavigate}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors group ${
                    isActive
                      ? 'bg-primary/10 text-primary font-bold border border-primary/20'
                      : 'hover:bg-gray-50 text-gray-600 border border-transparent'
                  }`}
                >
                  <span className={`material-symbols-outlined text-[22px] ${isActive ? 'icon-filled' : ''}`}>
                    {item.icon}
                  </span>
                  <span className="text-sm">{item.label}</span>
                </Link>
              );
            })}
          </>
        )}
      </nav>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex w-72 flex-col justify-between bg-white border-r border-gray-200 h-screen shrink-0 overflow-y-auto">
        {nav({})}
      </aside>

      {shell && (
        <>
          <div
            className={cn(
              'fixed inset-0 z-40 bg-black/40 lg:hidden transition-opacity duration-200',
              mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none',
            )}
            aria-hidden={!mobileOpen}
            onClick={closeMobile}
          />
          <aside
            className={cn(
              'fixed left-0 top-0 z-50 h-full w-[min(18rem,100vw)] flex flex-col bg-white border-r border-gray-200 shadow-xl lg:hidden transition-transform duration-200 ease-out',
              mobileOpen ? 'translate-x-0' : '-translate-x-full',
            )}
            aria-hidden={!mobileOpen}
          >
            {nav({ onNavigate: closeMobile, showClose: true })}
          </aside>
        </>
      )}
    </>
  );
}
