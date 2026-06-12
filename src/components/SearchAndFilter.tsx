import { Search, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { FilterStatus, SortOption } from '@/types';

type SearchAndFilterProps = {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filter: FilterStatus;
  onFilterChange: (filter: FilterStatus) => void;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
};

const filters: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Done' },
];

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'priority', label: 'Priority' },
  { value: 'alphabetical', label: 'A–Z' },
];

export default function SearchAndFilter({
  searchQuery,
  onSearchChange,
  filter,
  onFilterChange,
  sort,
  onSortChange,
}: SearchAndFilterProps) {
  return (
    <div className="mb-5 space-y-3">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => onSearchChange(e.target.value)}
          placeholder="Search todos..."
          className="w-full pl-10 pr-4 py-2.5 bg-surface rounded-xl border border-surface-lighter text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
        />
      </div>

      {/* Filter & Sort row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Filter buttons */}
        <div className="flex gap-1 bg-surface rounded-xl p-1">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => onFilterChange(f.value)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
                filter === f.value
                  ? 'bg-brand text-surface'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-lighter'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Sort dropdown */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-text-muted" />
          <select
            value={sort}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onSortChange(e.target.value as SortOption)}
            className="bg-surface border border-surface-lighter text-text-secondary text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:border-brand cursor-pointer"
          >
            {sortOptions.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
