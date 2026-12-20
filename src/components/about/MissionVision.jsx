import { Check } from 'lucide-react'
import { about } from '@/config/about'
import Eyebrow from '@/components/ui/Eyebrow'
import Section from '@/components/ui/Section'
import HoverImageCard from '@/components/ui/HoverImageCard'

export default function MissionVision() {
  const { mission } = about
  return (
    <Section tone="paper" spacing="tight">
      <div className="grid overflow-hidden rounded-3xl border border-gold/30 bg-ivory lg:grid-cols-12">
        <div className="relative min-h-64 lg:col-span-3">
          <HoverImageCard
            tone="light"
            frame="border-ivory"
            image={mission.image}
            hoverImage={mission.hoverImage}
            alt={mission.imageAlt}
            className="absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-transparent to-ivory lg:block"
          />
        </div>

        <div className="p-8 lg:col-span-6 lg:p-10">
          <Eyebrow>{mission.eyebrow}</Eyebrow>
          <div className="mt-7 grid gap-8 sm:grid-cols-2">
            {mission.items.map(({ icon: Icon, title, text }) => (
              <div key={title} className="group flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-gold/50 bg-ivory-100 text-gold-700 transition-colors duration-500 ease-luxe group-hover:bg-gold group-hover:text-espresso-950">
                  <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-2xl font-semibold">{title}</h2>
                  <p className="mt-2 text-sm text-espresso-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gold/30 p-8 lg:col-span-3 lg:border-t-0 lg:border-l lg:p-10">
          <h2 className="font-display text-2xl font-semibold">{mission.valuesTitle}</h2>
          <ul className="mt-5 space-y-3">
            {mission.values.map((v) => (
              <li key={v} className="flex items-center gap-3 text-sm text-espresso-700">
                <Check className="size-4 shrink-0 text-gold-700" strokeWidth={2} aria-hidden="true" />
                {v}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
