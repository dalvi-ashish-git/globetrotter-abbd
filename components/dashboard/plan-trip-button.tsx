import Link from 'next/link';

export function PlanTripCard() {
  return (
    <Link
      href="/trips/new"
      className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-6 text-center transition hover:border-emerald-500 hover:bg-emerald-50/30"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
        <span className="text-2xl font-bold">+</span>
      </div>
      <span className="mt-3 font-bold text-slate-900">Plan a trip</span>
      <span className="mt-1 text-xs text-slate-500">Create new itinerary</span>
    </Link>
  );
}