import Link from 'next/link';

interface TripItem {
  id: string;
  name: string;
  dates: string;
  budget: string;
  stops: string;
  image: string;
}

const defaultTrips: TripItem[] = [
  { id: '1', name: 'Paris + Rome', dates: 'May 12 - May 21, 2026', budget: '$2,300', stops: '2 Cities • 8 Days', image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?q=80&w=400&auto=format&fit=crop' },
  { id: '2', name: 'Kyoto Escape', dates: 'Jun 04 - Jun 12, 2026', budget: '$1,850', stops: '1 City • 7 Days', image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=400&auto=format&fit=crop' },
  { id: '3', name: 'Iceland Loop', dates: 'Jul 19 - Jul 27, 2026', budget: '$3,100', stops: '4 Stops • 9 Days', image: 'https://images.unsplash.com/photo-1529963183134-61a90db47eaf?q=80&w=400&auto=format&fit=crop' },
];

export function RecentTrips({ trips = defaultTrips }: { trips?: TripItem[] }) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">Previous Trips</h2>
        <Link href="/trips" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
          View all ({trips.length})
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {trips.map((trip) => (
          <div
            key={trip.id}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300 hover:shadow-md"
          >
            <div className="h-32 w-full overflow-hidden rounded-xl bg-slate-100">
              <img src={trip.image} alt={trip.name} className="h-full w-full object-cover" />
            </div>
            <div className="mt-3 flex-1">
              <h3 className="font-bold text-slate-900">{trip.name}</h3>
              <p className="mt-1 text-xs text-slate-500">{trip.dates}</p>
              <p className="mt-0.5 text-xs text-slate-400">{trip.stops}</p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-400">Budget</span>
                <p className="text-sm font-bold text-slate-900">{trip.budget}</p>
              </div>
              <Link
                href={`/trips/${trip.id}/itinerary`}
                className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
              >
                Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}