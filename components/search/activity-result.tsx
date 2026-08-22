export interface ActivityItem {
  id: string;
  type: 'activity';
  name: string;
  category: string;
  city: string;
  country: string;
  cost: string;
  duration: string;
  description: string;
  rating: number;
}

export function ActivityResultCard({ item }: { item: ActivityItem }) {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md md:flex-row md:items-center">
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
            {item.category}
          </span>
          <span className="text-xs text-slate-400">•</span>
          <span className="text-xs font-medium text-slate-500">
            {item.city}, {item.country}
          </span>
        </div>

        <h3 className="text-base font-bold text-slate-900">{item.name}</h3>
        <p className="max-w-2xl text-xs text-slate-500 line-clamp-2">{item.description}</p>

        <div className="flex items-center gap-4 pt-1 text-xs text-slate-600">
          <span>
            <strong className="font-semibold text-slate-900">Duration:</strong> {item.duration}
          </span>
          <span>
            <strong className="font-semibold text-slate-900">Rating:</strong> ★ {item.rating.toFixed(1)}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3 md:flex-col md:items-end md:border-t-0 md:pt-0">
        <div className="text-left md:text-right">
          <span className="text-[10px] uppercase tracking-wider text-slate-400">Est. Cost</span>
          <p className="text-base font-bold text-slate-900">{item.cost}</p>
        </div>

        <button className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700">
          + Add to Trip
        </button>
      </div>
    </div>
  );
}