export default function NewTripPage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">New trip</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">Create a trip</h1>
      </header>

      <div className="glass-panel p-6">
        <form className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">Trip name</label>
            <input placeholder="Spring in Europe" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-brand-500" />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Start date</label>
            <input type="date" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-brand-500" />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">End date</label>
            <input type="date" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-brand-500" />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">Description</label>
            <textarea rows={4} placeholder="Describe the vibe, goals, and route for this trip" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-brand-500" />
          </div>

          <div className="md:col-span-2">
            <button type="submit" className="btn-primary">Create trip</button>
          </div>
        </form>
      </div>
    </div>
  );
}
