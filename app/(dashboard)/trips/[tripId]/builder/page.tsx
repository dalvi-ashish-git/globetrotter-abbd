export default async function TripBuilderPage({
  params,
}: {
  params: Promise<{ tripId: string }>;
}) {
  const { tripId } = await params;

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">Builder</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">Itinerary Builder — {tripId}</h1>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-panel p-5">
          <h2 className="text-xl font-bold text-slate-900">Trip sections</h2>
          <div className="mt-5 space-y-3">
            {['Paris', 'Rome', 'Florence', 'Milan'].map((city) => (
              <div key={city} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 font-medium text-slate-800">
                {city}
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-5">
          <h2 className="text-xl font-bold text-slate-900">Quick actions</h2>
          <div className="mt-5 space-y-3">
            <button className="btn-secondary w-full justify-center">Add stop</button>
            <button className="btn-secondary w-full justify-center">Add activity</button>
            <button className="btn-primary w-full justify-center">Save itinerary</button>
          </div>
        </div>
      </div>
    </div>
  );
}
