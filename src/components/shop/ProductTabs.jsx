import { useId, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Check } from 'lucide-react'
import { commerce } from '@/config/products'
import { cn } from '@/lib/cn'

/** Accessible tabs (arrow keys, Home/End). The gold underline slides between tabs. Needs domMax LazyMotion above. */
export default function ProductTabs({ product }) {
  const uid = useId()
  const tabs = [
    { key: 'description', label: 'Description' },
    { key: 'specifications', label: 'Specifications' },
    ...(commerce.showRatings ? [{ key: 'reviews', label: `Reviews (${product.reviews})` }] : []),
  ]
  const [active, setActive] = useState('description')

  const onKeyDown = (e) => {
    const i = tabs.findIndex((t) => t.key === active)
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const target = tabs[(next + tabs.length) % tabs.length]
    setActive(target.key)
    document.getElementById(`${uid}-tab-${target.key}`)?.focus()
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Product information"
        onKeyDown={onKeyDown}
        className="flex gap-2 overflow-x-auto border-b border-gold/30"
      >
        {tabs.map((t) => {
          const selected = active === t.key
          return (
            <button
              key={t.key}
              id={`${uid}-tab-${t.key}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${uid}-panel-${t.key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(t.key)}
              className={cn(
                'relative px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors duration-300',
                selected ? 'bg-ivory text-espresso' : 'text-espresso-600 hover:text-espresso',
              )}
            >
              {t.label}
              {selected && (
                <m.span layoutId={`${uid}-underline`} className="absolute inset-x-0 -bottom-px h-0.5 bg-gold" />
              )}
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={active}
          role="tabpanel"
          id={`${uid}-panel-${active}`}
          aria-labelledby={`${uid}-tab-${active}`}
          className="pt-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {active === 'description' && (
            <div className="max-w-3xl">
              <p className="text-espresso-700">{product.long}</p>
              <ul className="mt-6 space-y-3">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 text-espresso-700">
                    <span className="grid size-6 place-items-center rounded-full bg-gold text-espresso-950">
                      <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {active === 'specifications' && (
            <dl className="max-w-2xl divide-y divide-gold/25 border-y border-gold/25">
              {product.specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-2 gap-4 py-3 text-sm">
                  <dt className="text-espresso-600">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          )}

          {active === 'reviews' && (
            <p className="max-w-2xl text-espresso-700">
              Rated {product.rating.toFixed(1)} out of 5 from {product.reviews} reviews. Individual customer reviews
              will appear here once the review system is connected.
            </p>
          )}
        </m.div>
      </AnimatePresence>
    </div>
  )
}
