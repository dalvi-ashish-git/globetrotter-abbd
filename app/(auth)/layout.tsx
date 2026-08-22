import type { ReactNode } from 'react';
import { AuthTopBar } from '@/components/layout/auth-topbar';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.12),_transparent_32%),linear-gradient(180deg,_#f8fafc_0%,_#f1f5f9_100%)]">
      <AuthTopBar />
      <main className="flex flex-1 items-center justify-center px-6 py-12">
        {children}
      </main>

      <footer className="border-t border-slate-200/70 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} GlobeTrotter — Plan smarter, travel further.
      </footer>
    </div>
  );
}