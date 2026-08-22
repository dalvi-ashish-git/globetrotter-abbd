import Link from 'next/link';

const recentTrips = [
  { name: 'Paris + Rome', dates: 'May 12 - May 21', budget: '$2,300' },
  { name: 'Kyoto Escape', dates: 'Jun 04 - Jun 12', budget: '$1,850' },
  { name: 'Iceland Loop', dates: 'Jul 19 - Jul 27', budget: '$3,100' },
];

const destinations = ['Paris', 'Tokyo', 'Lisbon', 'Bali', 'Reykjavík', 'Seoul'];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">Overview</p>
          <h1 className="mt-2 text-4xl font-black text-slate-900">Dashboard</h1>
        </div>
        <Link href="/trips/new" className="btn-primary">
          + Plan trip
        </Link>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="glass-panel p-5">
          <div className="text-sm text-slate-500">Trips</div>
          <div className="mt-3 text-3xl font-bold text-slate-900">12</div>
        </div>
        <div className="glass-panel p-5">
          <div className="text-sm text-slate-500">Budget tracked</div>
          <div className="mt-3 text-3xl font-bold text-slate-900">$18.4k</div>
        </div>
        <div className="glass-panel p-5">
          <div className="text-sm text-slate-500">Saved destinations</div>
          <div className="mt-3 text-3xl font-bold text-slate-900">24</div>
        </div>
      </section>

      <section className="grid gap-8 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="glass-panel p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Recent trips</h2>
            <Link href="/trips" className="text-sm font-medium text-brand-600 hover:text-brand-700">
              View all
            </Link>
          </div>

          <div className="space-y-4">
            {recentTrips.map((trip) => (
              <div key={trip.name} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div>
                  <div className="font-semibold text-slate-900">{trip.name}</div>
                  <div className="mt-1 text-sm text-slate-500">{trip.dates}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-slate-500">Budget</div>
                  <div className="font-semibold text-slate-900">{trip.budget}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6">
          <h2 className="text-xl font-bold text-slate-900">Popular destinations</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {destinations.map((destination) => (
              <span key={destination} className="rounded-full bg-slate-100 px-3 py-1.5 text-sm text-slate-700">
                {destination}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
