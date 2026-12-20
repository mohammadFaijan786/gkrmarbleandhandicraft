import { useId, useState } from 'react'
import { ChevronUp, Filter, RotateCcw } from 'lucide-react'
import { categories, materials, sizes } from '@/config/products'
import { cn } from '@/lib/cn'
import Button from '@/components/ui/Button'
import PriceRange from './PriceRange'

function Group({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  return (
    <div className="border-b border-gold/25 py-5 first:pt-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between font-display text-xl font-semibold"
      >
        {title}
        <ChevronUp
          className={cn('size-4 transition-transform duration-300 ease-luxe', !open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>
      {/* grid-rows trick = smooth height animation without measuring */}
      <div
        id={id}
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-luxe',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden" inert={!open}>
          <div className="space-y-3 pt-4">{children}</div>
        </div>
      </div>
    </div>
  )
}

const option = 'flex cursor-pointer items-center gap-3 text-sm text-espresso-700 transition-colors hover:text-espresso'

const toggle = (list, v) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

export default function FilterPanel({ filters, update, reset }) {
  return (
    <div className="border border-gold/30 bg-ivory p-6">
      <h2 className="mb-6 flex items-center gap-3 font-display text-2xl font-semibold">
        <Filter className="size-5 text-gold-700" strokeWidth={1.5} aria-hidden="true" />
        Filter Products
      </h2>

      <Group title="Category">
        {categories.map((c) => (
          <label key={c.id} className={option}>
            <input
              type="radio"
              name="category"
              className="size-4 accent-gold-700"
              checked={filters.category === c.id}
              onChange={() => update({ category: c.id })}
            />
            {c.label}
          </label>
        ))}
      </Group>

      <Group title="Material">
        {materials.map((m) => (
          <label key={m} className={option}>
            <input
              type="checkbox"
              className="size-4 accent-gold-700"
              checked={filters.materials.includes(m)}
              onChange={() => update({ materials: toggle(filters.materials, m) })}
            />
            {m}
          </label>
        ))}
      </Group>

      <Group title="Size">
        {sizes.map((s) => (
          <label key={s.id} className={option}>
            <input
              type="checkbox"
              className="size-4 accent-gold-700"
              checked={filters.sizes.includes(s.id)}
              onChange={() => update({ sizes: toggle(filters.sizes, s.id) })}
            />
            {s.label}
          </label>
        ))}
      </Group>

      <Group title="Price Range">
        <PriceRange low={filters.min} high={filters.max} onChange={(min, max) => update({ min, max })} />
      </Group>

      <Button variant="solid-dark" icon={RotateCcw} className="mt-6 w-full" onClick={reset}>
        Reset Filters
      </Button>
    </div>
  )
}
