import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">404</p>
        <h1 className="mt-3 text-5xl font-black text-slate-900">Page not found</h1>
        <p className="mt-3 text-slate-600">The page you were looking for does not exist.</p>
        <Link href="/dashboard" className="btn-primary mt-6">
          Back to dashboard
        </Link>
      </div>
    </main>
  );
}
