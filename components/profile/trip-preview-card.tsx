// components/profile/trip-preview-card.tsx
interface TripPreviewCardProps {
  id: string;
  name: string;
  coverImage?: string;
  onView: (id: string) => void;
}

export function TripPreviewCard({ id, name, coverImage, onView }: TripPreviewCardProps) {
  return (
    <div className="flex flex-col rounded-xl border border-slate-200 p-3">
      <div className="mb-3 flex h-32 items-center justify-center rounded-lg bg-slate-100 text-sm text-slate-500">
        {coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={coverImage} alt={name} className="h-full w-full rounded-lg object-cover" />
        ) : (
          name
        )}
      </div>
      <button
        onClick={() => onView(id)}
        className="rounded-lg border border-slate-300 py-1.5 text-sm font-medium"
      >
        View
      </button>
    </div>
  );
}