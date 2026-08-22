import Link from 'next/link';
import { CircleUserRound } from 'lucide-react';
import { DASHBOARD_NAV_ITEMS } from '@/lib/constants';
import { getCurrentUser } from '@/lib/permissions';
import { SignOutButton } from '@/components/layout/sign-out-button';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  const displayName = user?.name ?? user?.email ?? 'Traveler';
  const initials = (user?.name ?? user?.email ?? '?')
    .split(' ')
    .map((part) => part.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('');

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 flex w-72 flex-col border-r border-slate-200 bg-white/90 px-6 py-8 backdrop-blur-sm">
        <div className="mb-10 text-2xl font-black tracking-tight text-slate-900">GlobeTrotter</div>

        <nav className="space-y-2">
          {DASHBOARD_NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
            >
              {item.label}
            </Link>
          ))}
          {user?.role === 'ADMIN' && (
            <Link
              href="/admin"
              className="block rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Admin
            </Link>
          )}
        </nav>

        <div className="mt-auto space-y-4">
          <div className="rounded-2xl bg-brand-50 p-4 text-sm text-brand-700 ring-1 ring-brand-100">
            <div className="font-semibold">Ready for your next trip?</div>
            <Link
              href="/trips/new"
              className="mt-3 inline-flex rounded-lg bg-brand-500 px-3 py-2 text-white hover:bg-brand-600"
            >
              Plan a trip
            </Link>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3">
            {user?.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.image}
                alt={displayName}
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                {initials || <CircleUserRound className="h-5 w-5" />}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-slate-800">{displayName}</div>
              <div className="truncate text-xs text-slate-500">{user?.email}</div>
            </div>
          </div>

          <SignOutButton />
        </div>
      </aside>

      <main className="ml-72 p-8">{children}</main>
    </div>
  );
}