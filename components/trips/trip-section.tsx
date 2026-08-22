'use client';

export interface SectionData {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  budget: string;
}

interface TripSectionProps {
  sectionIndex: number;
  section: SectionData;
  onUpdate: (id: string, updated: Partial<SectionData>) => void;
  onRemove: (id: string) => void;
}

export function TripSectionCard({
  sectionIndex,
  section,
  onUpdate,
  onRemove,
}: TripSectionProps) {
  return (
    <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-900">
          Section {sectionIndex + 1}: {section.title || 'Untitled Section'}
        </h3>
        <button
          type="button"
          onClick={() => onRemove(section.id)}
          className="text-xs font-semibold text-rose-500 hover:text-rose-700"
        >
          Remove
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Section Title / Stop
          </label>
          <input
            type="text"
            value={section.title}
            onChange={(e) => onUpdate(section.id, { title: e.target.value })}
            placeholder="e.g. Travel section, hotel, or activity..."
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Description & Details
          </label>
          <textarea
            rows={2}
            value={section.description}
            onChange={(e) => onUpdate(section.id, { description: e.target.value })}
            placeholder="All the necessary information about this section (flight info, hotel booking, activities)..."
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>

        {/* Date Range & Budget Bar */}
        <div className="grid gap-3 pt-1 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Date Range
            </span>
            <div className="mt-1.5 flex items-center gap-2">
              <input
                type="date"
                value={section.startDate}
                onChange={(e) => onUpdate(section.id, { startDate: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-800 focus:outline-none"
              />
              <span className="text-xs font-medium text-slate-400">to</span>
              <input
                type="date"
                value={section.endDate}
                onChange={(e) => onUpdate(section.id, { endDate: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-800 focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Budget of this section
            </span>
            <div className="mt-1.5 flex items-center rounded-lg border border-slate-200 bg-white px-3 py-1">
              <span className="text-xs font-bold text-slate-400">$</span>
              <input
                type="number"
                value={section.budget}
                onChange={(e) => onUpdate(section.id, { budget: e.target.value })}
                placeholder="0.00"
                className="w-full pl-1.5 text-xs font-semibold text-slate-900 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}