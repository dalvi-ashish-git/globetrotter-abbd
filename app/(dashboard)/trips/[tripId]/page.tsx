import Link from 'next/link';

export default async function TripOverviewPage({
  params,
}: {
  params: Promise<{ tripId: string }>;
}) {
  const { tripId } = await params;

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">Trip</p>
          <h1 className="mt-2 text-4xl font-black text-slate-900">Overview: {tripId}</h1>
        </div>
        <div className="flex gap-3">
          <Link href={`/trips/${tripId}/builder`} className="btn-secondary">
            Builder
          </Link>
          <Link href={`/trips/${tripId}/itinerary`} className="btn-primary">
            Itinerary
          </Link>
        </div>
      </header>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="glass-panel p-5">
          <div className="text-sm text-slate-500">Cities</div>
          <div className="mt-2 text-3xl font-bold text-slate-900">4</div>
        </div>
        <div className="glass-panel p-5">
          <div className="text-sm text-slate-500">Activities</div>
          <div className="mt-2 text-3xl font-bold text-slate-900">18</div>
        </div>
        <div className="glass-panel p-5">
          <div className="text-sm text-slate-500">Budget</div>
          <div className="mt-2 text-3xl font-bold text-slate-900">$2.4k</div>
        </div>
      </div>
    </div>
  );
}
