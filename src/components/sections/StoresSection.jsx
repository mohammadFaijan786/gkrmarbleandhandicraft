import { useState } from 'react'
import { stores } from '@/config/content'
import { cn } from '@/lib/cn'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import StoreCard from '@/components/cards/StoreCard'

const cities = ['All locations', ...new Set(stores.map((s) => s.city))]

export default function StoresSection({ tone = 'light' }) {
  const [city, setCity] = useState(cities[0])
  const visible = city === cities[0] ? stores : stores.filter((s) => s.city === city)

  return (
    <Section tone={tone} id="stores">
      <SectionHeading
        tone={tone === 'dark' || tone === 'deep' ? 'dark' : 'light'}
        title="Visit our experience centres"
        description="See the marble, the carving and the finish in person, with a designer to walk you through."
      />

      {cities.length > 2 && (
        <div role="group" aria-label="Filter by city" className="mt-10 flex flex-wrap gap-3">
          {cities.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={c === city}
              onClick={() => setCity(c)}
              className={cn(
                'rounded-xs border px-5 py-2 text-sm transition-colors duration-300',
                c === city
                  ? 'border-gold-600 bg-gold-600 text-white'
                  : 'border-gold/50 text-espresso hover:border-gold-600',
              )}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <div className="mt-10 space-y-8">
        {visible.map((s) => (
          <StoreCard key={s.id} store={s} />
        ))}
      </div>
    </Section>
  )
}
