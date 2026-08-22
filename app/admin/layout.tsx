import Link from 'next/link';
import { requireAdmin } from '@/lib/permissions';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Server-side guard: only ADMIN role can reach this area.
  await requireAdmin();

  return (
    <div className="min-h-screen bg-slate-100">
      <aside className="fixed inset-y-0 left-0 w-64 border-r border-slate-200 bg-white p-6">
        <div className="mb-8 text-2xl font-black text-slate-900">Admin</div>
        <nav className="space-y-2 text-sm font-medium text-slate-700">
          <Link href="/admin" className="block rounded-xl px-3 py-2 hover:bg-slate-100">
            Overview
          </Link>
          <Link href="/dashboard" className="block rounded-xl px-3 py-2 hover:bg-slate-100">
            Back to app
          </Link>
        </nav>
      </aside>
      <main className="ml-64 p-8">{children}</main>
    </div>
  );
}