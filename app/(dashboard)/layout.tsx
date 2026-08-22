import Link from 'next/link';

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/trips', label: 'My Trips' },
  { href: '/search', label: 'Search' },
  { href: '/community', label: 'Community' },
  { href: '/profile', label: 'Profile' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 w-72 border-r border-slate-200 bg-white/90 px-6 py-8 backdrop-blur-sm">
        <div className="mb-10 text-2xl font-black tracking-tight text-slate-900">GlobeTrotter</div>

        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-10 rounded-2xl bg-brand-50 p-4 text-sm text-brand-700 ring-1 ring-brand-100">
          <div className="font-semibold">Ready for your next trip?</div>
          <Link href="/trips/new" className="mt-3 inline-flex rounded-lg bg-brand-500 px-3 py-2 text-white hover:bg-brand-600">
            Plan a trip
          </Link>
        </div>
      </aside>

      <main className="ml-72 p-8">{children}</main>
    </div>
  );
}
