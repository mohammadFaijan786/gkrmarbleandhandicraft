import { LayoutGrid, List, SlidersHorizontal } from 'lucide-react'
import { sortOptions } from '@/lib/products'
import { cn } from '@/lib/cn'

const viewBtn = 'grid size-10 place-items-center border transition-colors duration-300'

export default function SortBar({ from, to, total, sort, view, onSort, onView, onOpenFilters }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onOpenFilters}
          className="flex items-center gap-2 rounded-xs border border-gold/50 px-4 py-2.5 text-sm font-medium transition-colors hover:border-gold lg:hidden"
        >
          <SlidersHorizontal className="size-4" strokeWidth={1.5} aria-hidden="true" />
          Filters
        </button>
        <p className="text-sm text-espresso-600" aria-live="polite">
          {total === 0 ? 'No products found' : `Showing ${from}-${to} of ${total} products`}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <label className="flex items-center gap-3 text-sm">
          <span className="hidden text-espresso-600 sm:inline">Sort by:</span>
          <select
            aria-label="Sort products"
            value={sort}
            onChange={(e) => onSort(e.target.value)}
            className="rounded-xs border border-gold/40 bg-ivory px-3 py-2.5 text-sm focus:border-gold focus:outline-none"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <div role="group" aria-label="Layout" className="hidden sm:flex">
          <button
            type="button"
            aria-label="Grid view"
            aria-pressed={view === 'grid'}
            onClick={() => onView('grid')}
            className={cn(
              viewBtn,
              'rounded-l-xs',
              view === 'grid' ? 'border-gold bg-gold text-espresso-950' : 'border-gold/40 hover:border-gold',
            )}
          >
            <LayoutGrid className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="List view"
            aria-pressed={view === 'list'}
            onClick={() => onView('list')}
            className={cn(
              viewBtn,
              '-ml-px rounded-r-xs',
              view === 'list' ? 'border-gold bg-gold text-espresso-950' : 'border-gold/40 hover:border-gold',
            )}
          >
            <List className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
