import { m } from 'framer-motion'
import { categories } from '@/config/products'
import { cn } from '@/lib/cn'

/** Pill tabs. The gold pill slides between tabs (shared layoutId); needs LazyMotion with domMax above it. */
export default function CategoryTabs({ value, onChange }) {
  return (
    <div role="group" aria-label="Browse by category" className="-mx-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
      <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
        {categories.map(({ id, label, icon: Icon }) => {
          const active = value === id
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(id)}
              className={cn(
                'relative flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors duration-300',
                active ? 'text-espresso-950' : 'text-espresso-700 hover:text-gold-700',
              )}
            >
              {active && (
                <m.span
                  layoutId="category-pill"
                  className="absolute inset-0 rounded-full bg-gold"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <Icon className="relative size-4" strokeWidth={1.5} aria-hidden="true" />
              <span className="relative">{label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
