import Link from 'next/link';

export interface DestinationItem {
  id: string;
  type: 'destination';
  name: string;
  country: string;
  region: string;
  image: string;
  description: string;
  popularActivitiesCount: number;
}

export function DestinationResultCard({ item }: { item: DestinationItem }) {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md md:flex-row md:items-center">
      <div className="flex items-start gap-4">
        <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-slate-100">
          <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
              City / Destination
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs font-medium text-slate-500">{item.region}</span>
          </div>
          <h3 className="text-base font-bold text-slate-900">
            {item.name}, {item.country}
          </h3>
          <p className="max-w-2xl text-xs text-slate-500 line-clamp-2">{item.description}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3 md:flex-col md:items-end md:border-t-0 md:pt-0">
        <span className="text-xs font-medium text-slate-500">
          {item.popularActivitiesCount} activities available
        </span>
        <Link
          href={`/search?type=activity&city=${encodeURIComponent(item.name)}`}
          className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          View Activities
        </Link>
      </div>
    </div>
  );
}