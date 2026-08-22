export default async function TripItineraryPage({
  params,
}: {
  params: Promise<{ tripId: string }>;
}) {
  const { tripId } = await params;

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">Itinerary</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">Trip Plan — {tripId}</h1>
      </header>

      <div className="grid gap-5">
        <div className="glass-panel p-5">
          <div className="mb-3 text-lg font-bold text-slate-900">Day 1</div>
          <ul className="space-y-2 text-slate-700">
            <li>• Arrive in Paris</li>
            <li>• Eiffel Tower visit</li>
            <li>• Seine dinner cruise</li>
          </ul>
        </div>
        <div className="glass-panel p-5">
          <div className="mb-3 text-lg font-bold text-slate-900">Day 2</div>
          <ul className="space-y-2 text-slate-700">
            <li>• Louvre and Latin Quarter</li>
            <li>• Coffee walking tour</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
