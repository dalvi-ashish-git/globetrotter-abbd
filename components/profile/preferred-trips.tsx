// components/profile/preferred-trips.tsx
interface PreferredTripsProps {
  trips: { id: string; name: string }[];
}

export function PreferredTrips({ trips }: PreferredTripsProps) {
  if (trips.length === 0) return null;

  return (
    <div className="mt-8">
      <h3 className="mb-3 text-lg font-semibold text-slate-900">Preferred Trips</h3>
      <div className="grid gap-4 sm:grid-cols-3">
        {trips.map((trip) => (
          <div key={trip.id} className="rounded-xl border border-slate-200 p-4">
            {trip.name}
          </div>
        ))}
      </div>
    </div>
  );
}