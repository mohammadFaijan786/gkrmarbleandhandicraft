import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'

function pageList(page, count) {
  if (count <= 5) return Array.from({ length: count }, (_, i) => i + 1)
  const wanted = [...new Set([1, count, page - 1, page, page + 1])]
    .filter((n) => n >= 1 && n <= count)
    .sort((a, b) => a - b)
  return wanted.flatMap((n, i) => (i > 0 && n - wanted[i - 1] > 1 ? ['gap', n] : [n]))
}

const base =
  'grid size-10 place-items-center rounded-xs border text-sm transition-colors duration-300 disabled:pointer-events-none disabled:opacity-40'

export default function Pagination({ page, pageCount, onChange }) {
  if (pageCount <= 1) return null
  return (
    <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
      <button
        type="button"
        aria-label="Previous page"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className={cn(base, 'border-gold/40 hover:border-gold')}
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
      </button>
      {pageList(page, pageCount).map((n, i) =>
        n === 'gap' ? (
          <span key={`gap-${i}`} aria-hidden="true" className="px-1 text-espresso-600">
            …
          </span>
        ) : (
          <button
            key={n}
            type="button"
            aria-label={`Page ${n}`}
            aria-current={n === page ? 'page' : undefined}
            onClick={() => onChange(n)}
            className={cn(
              base,
              n === page ? 'border-gold bg-gold text-espresso-950' : 'border-gold/40 hover:border-gold',
            )}
          >
            {n}
          </button>
        ),
      )}
      <button
        type="button"
        aria-label="Next page"
        disabled={page === pageCount}
        onClick={() => onChange(page + 1)}
        className={cn(base, 'border-gold/40 hover:border-gold')}
      >
        <ChevronRight className="size-4" aria-hidden="true" />
      </button>
    </nav>
  )
}
