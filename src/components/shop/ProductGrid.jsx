import { AnimatePresence, m } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { cn } from '@/lib/cn'
import Button from '@/components/ui/Button'
import ShopProductCard from './ShopProductCard'

/** Cards fade/scale in and out, and the rest glide into their new place when filters change (layout animation). */
export default function ProductGrid({ items, view, wishlist, onReset }) {
  if (!items.length) {
    return (
      <div className="border border-gold/30 bg-ivory px-6 py-16 text-center">
        <h2 className="font-display text-2xl font-semibold">No products match these filters</h2>
        <p className="mx-auto mt-3 max-w-md text-espresso-700">Try removing a filter, or widen the price range.</p>
        <Button variant="solid-dark" icon={RotateCcw} onClick={onReset} className="mt-6">
          Reset Filters
        </Button>
      </div>
    )
  }

  return (
    <ul className={cn('grid gap-6', view === 'grid' ? 'md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1')}>
      <AnimatePresence mode="popLayout" initial={false}>
        {items.map((p) => (
          <m.li
            key={p.id}
            layout
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <ShopProductCard product={p} view={view} wished={wishlist.has(p.id)} onToggleWish={wishlist.toggle} />
          </m.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}
