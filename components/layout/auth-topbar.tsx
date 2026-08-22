import Link from 'next/link';
import { CircleUserRound, Globe2 } from 'lucide-react';
import { APP_NAME } from '@/lib/constants';

/**
 * Top bar shown on the authentication screens (login / register).
 * Brand on the left, profile icon anchored to the top right.
 */
export function AuthTopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-black tracking-tight text-slate-900"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white shadow-sm">
            <Globe2 className="h-5 w-5" />
          </span>
          {APP_NAME}
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            aria-label="Your profile"
            title="Your profile"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-brand-300 hover:text-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-100"
          >
            <CircleUserRound className="h-6 w-6" />
          </Link>
        </div>
      </div>
    </header>
  );
}