const results = [
  { title: 'Paris, France', type: 'City', meta: '4 nights · Popular city break' },
  { title: 'Montmartre Food Tour', type: 'Activity', meta: 'Local experience · €45' },
  { title: 'Kyoto, Japan', type: 'City', meta: '3 nights · Seasonal cherry blossoms' },
];

export default function SearchPage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">Discover</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">Search</h1>
      </header>

      <div className="glass-panel p-5">
        <div className="flex flex-col gap-3 md:flex-row">
          <input
            placeholder="Search cities, activities, experiences..."
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500"
          />
          <button className="btn-primary md:w-auto">Search</button>
        </div>
      </div>

      <div className="grid gap-4">
        {results.map((result) => (
          <div key={result.title} className="glass-panel flex items-center justify-between gap-4 p-5">
            <div>
              <div className="text-lg font-bold text-slate-900">{result.title}</div>
              <div className="mt-1 text-sm text-slate-500">{result.meta}</div>
            </div>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
              {result.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
