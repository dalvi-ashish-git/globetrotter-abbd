import { ActivityItem, ActivityResultCard } from './activity-result';
import { DestinationItem, DestinationResultCard } from './destination-result';

type SearchResultItem = ActivityItem | DestinationItem;

interface SearchResultsProps {
  results: SearchResultItem[];
}

export function SearchResults({ results }: SearchResultsProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">Results</h2>
        <span className="text-xs font-medium text-slate-500">
          Showing {results.length} option{results.length === 1 ? '' : 's'}
        </span>
      </div>

      <div className="space-y-3">
        {results.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-12 text-center text-slate-500">
            No options found matching your search criteria.
          </div>
        ) : (
          results.map((item) =>
            item.type === 'activity' ? (
              <ActivityResultCard key={item.id} item={item} />
            ) : (
              <DestinationResultCard key={item.id} item={item} />
            )
          )
        )}
      </div>
    </section>
  );
}