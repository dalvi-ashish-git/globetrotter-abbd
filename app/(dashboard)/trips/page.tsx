import Link from 'next/link';

const trips = [
  { id: 'trip-1', name: 'European Highlights', date: 'May 2026', status: 'Planned' },
  { id: 'trip-2', name: 'Japan Circuit', date: 'Jun 2026', status: 'Draft' },
  { id: 'trip-3', name: 'South America Route', date: 'Aug 2026', status: 'Published' },
];

export default function TripsPage() {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">Trips</p>
          <h1 className="mt-2 text-4xl font-black text-slate-900">My Trips</h1>
        </div>
        <Link href="/trips/new" className="btn-primary">
          + New trip
        </Link>
      </header>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {trips.map((trip) => (
          <div key={trip.id} className="glass-panel overflow-hidden p-5">
            <div className="h-28 rounded-2xl bg-gradient-to-br from-brand-100 via-cyan-100 to-indigo-100" />
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">{trip.name}</h2>
                <p className="mt-1 text-sm text-slate-500">{trip.date}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                {trip.status}
              </span>
            </div>

            <div className="mt-5 flex gap-3">
              <Link href={`/trips/${trip.id}/itinerary`} className="btn-secondary flex-1 justify-center">
                Open
              </Link>
              <Link href={`/trips/${trip.id}/builder`} className="btn-primary flex-1 justify-center">
                Edit
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
