export default async function TripCalendarPage({
  params,
}: {
  params: Promise<{ tripId: string }>;
}) {
  const { tripId } = await params;

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">Calendar</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">Trip Calendar — {tripId}</h1>
      </header>

      <div className="glass-panel p-5">
        <div className="grid grid-cols-7 gap-3 text-center text-sm text-slate-600">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
            <div key={day} className="font-semibold text-slate-500">
              {day}
            </div>
          ))}
          {Array.from({ length: 14 }).map((_, index) => (
            <div key={index} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-700">
              {index + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
