'use client';

interface SearchBarProps {
  query: string;
  onQueryChange: (q: string) => void;
  selectedGroup: string;
  onGroupChange: (g: string) => void;
}

export function SearchBar({
  query,
  onQueryChange,
  selectedGroup,
  onGroupChange,
}: SearchBarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm md:flex-row md:items-center">
      <div className="relative flex-1">
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search activities or cities (e.g. Paragliding, Museum, Kyoto)..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
        />
      </div>

      <div className="flex items-center gap-2">
        <select
          value={selectedGroup}
          onChange={(e) => onGroupChange(e.target.value)}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-600 focus:border-emerald-500 focus:outline-none"
        >
          <option value="all">Group by: All</option>
          <option value="city">Group by: City</option>
          <option value="category">Group by: Category</option>
          <option value="price">Group by: Price</option>
        </select>

        <button className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100">
          Filter
        </button>

        <button className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100">
          Sort by...
        </button>
      </div>
    </div>
  );
}