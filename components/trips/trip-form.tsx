'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function TripForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    tripName: '',
    place: '',
    startDate: '',
    endDate: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Replace with your Server Action or API mutation
    // e.g., const res = await createTrip(formData);
    setTimeout(() => {
      setLoading(false);
      // Redirect to Builder (Screen 5) as defined in architecture
      router.push('/trips/demo-trip-123/builder');
    }, 600);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">Plan a new trip</h2>
        <p className="text-xs text-slate-500">Enter your destination details and dates to get started.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Trip Name / Overview */}
        <div className="space-y-1.5 md:col-span-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Trip Name / Title
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Summer Euro Vacation or Tokyo Exploration"
            value={formData.tripName}
            onChange={(e) => setFormData({ ...formData, tripName: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        {/* Place */}
        <div className="space-y-1.5 md:col-span-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Select a Place / Destination
          </label>
          <input
            type="text"
            required
            placeholder="Search destination city or region (e.g. Switzerland, Rome)..."
            value={formData.place}
            onChange={(e) => setFormData({ ...formData, place: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        {/* Start Date */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Start Date
          </label>
          <input
            type="date"
            required
            value={formData.startDate}
            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        {/* End Date */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            End Date
          </label>
          <input
            type="date"
            required
            value={formData.endDate}
            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-50"
        >
          {loading ? 'Creating Trip...' : 'Create & Build Itinerary →'}
        </button>
      </div>
    </form>
  );
}