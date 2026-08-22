// components/profile/trip-section.tsx
import { TripPreviewCard } from "./trip-preview-card";

interface TripSectionProps {
  title: string;
  trips: { id: string; name: string; coverImage?: string }[];
  onView: (id: string) => void;
}

export function TripSection({ title, trips, onView }: TripSectionProps) {
  return (
    <div className="mt-8">
      <h3 className="mb-3 text-lg font-semibold text-slate-900">{title}</h3>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {trips.map((trip) => (
          <TripPreviewCard key={trip.id} {...trip} onView={onView} />
        ))}
      </div>
    </div>
  );
}