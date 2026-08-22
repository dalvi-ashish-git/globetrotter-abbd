import Link from 'next/link';

const highlights = [
  'Multi-city itinerary creation',
  'Destination and activity search',
  'Budget planning and cost tracking',
  'Calendar and shared trip views',
];

export default function HomePage() {
  return (
    <main className="min-h-screen px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <nav className="mb-16 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight text-slate-900">GlobeTrotter</div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="btn-secondary">
              Log in
            </Link>
            <Link href="/register" className="btn-primary">
              Sign up
            </Link>
          </div>
        </nav>

        <section className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700 ring-1 ring-brand-100">
              Travel planning made simple
            </span>
            <h1 className="mt-6 text-5xl font-black tracking-tight text-slate-900 sm:text-6xl">
              Build dream trips with smarter planning.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-600">
              Plan multi-city adventures, organize stops, compare budgets, and share your itinerary with friends and family.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/register" className="btn-primary">
                Start planning
              </Link>
              <Link href="/dashboard" className="btn-secondary">
                View dashboard
              </Link>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item} className="glass-panel px-4 py-3 text-sm text-slate-700">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-6">
            <div className="rounded-2xl bg-slate-900 p-5 text-white shadow-soft">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">Next adventure</span>
                <span className="rounded-full bg-emerald-500/20 px-2 py-1 text-xs font-medium text-emerald-300">
                  Ready
                </span>
              </div>
              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Trip</p>
                  <h2 className="mt-2 text-2xl font-bold">Europe Discovery</h2>
                </div>
                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div className="rounded-xl bg-slate-800 p-3">
                    <div className="text-slate-400">Days</div>
                    <div className="mt-1 text-xl font-semibold">12</div>
                  </div>
                  <div className="rounded-xl bg-slate-800 p-3">
                    <div className="text-slate-400">Cities</div>
                    <div className="mt-1 text-xl font-semibold">4</div>
                  </div>
                  <div className="rounded-xl bg-slate-800 p-3">
                    <div className="text-slate-400">Budget</div>
                    <div className="mt-1 text-xl font-semibold">$2.4k</div>
                  </div>
                </div>
                <div className="h-32 rounded-xl bg-gradient-to-br from-emerald-400 via-cyan-500 to-indigo-500 p-4 text-sm">
                  <div className="flex h-full items-end justify-between text-white/90">
                    <span>Paris</span>
                    <span>Rome</span>
                    <span>Barcelona</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
