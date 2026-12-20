import { cn } from '@/lib/cn'

export default function FilterTabs({ categories, value, onChange, label = 'Filter by category' }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap justify-center gap-2 border-y border-gold/25 py-5 sm:gap-3">
      {categories.map((category) => (
        <button key={category} type="button" aria-pressed={value === category} onClick={() => onChange(category)}
          className={cn('rounded-xs border px-4 py-2.5 text-sm font-medium transition-colors duration-300 sm:px-6', value === category ? 'border-espresso bg-espresso text-ivory' : 'border-transparent text-espresso-600 hover:border-gold/60 hover:text-gold-700')}>
          {category}
        </button>
      ))}
    </div>
  )
}
