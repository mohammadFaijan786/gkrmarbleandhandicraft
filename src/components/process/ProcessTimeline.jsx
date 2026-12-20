import { useRef } from 'react'
import { processPage } from '@/config/processPage'
import { useProcessTimeline } from '@/hooks/useProcessTimeline'
import { cn } from '@/lib/cn'
import HoverImageCard from '@/components/ui/HoverImageCard'
import OrnateHeading from '@/components/ui/OrnateHeading'
import Section from '@/components/ui/Section'

const leaf = 'rounded-tl-[3rem] rounded-br-[3rem]'

function Step({ step, index }) {
  const Icon = step.icon
  const textFirst = index % 2 === 0 // desktop zig-zag: text left / photo right, then swap

  return (
    <li data-tl-step className="relative pl-20 md:grid md:grid-cols-[1fr_5rem_1fr] md:items-center md:gap-x-6 md:pl-0">
      <span
        data-tl-badge
        data-active="true"
        className={cn(
          'absolute top-0 left-0 grid size-14 place-items-center rounded-full border-2 border-gold-600 bg-cream text-gold-700 ring-8 ring-cream',
          'transition-colors duration-500 ease-luxe data-[active=true]:bg-gold-600 data-[active=true]:text-cream',
          'md:static md:order-2 md:justify-self-center',
        )}
      >
        <Icon className="size-6" strokeWidth={1.4} aria-hidden="true" />
      </span>

      <div data-tl-text className={cn(textFirst ? 'md:order-1 md:pr-6' : 'md:order-3 md:pl-6')}>
        <span aria-hidden="true" className="font-display text-6xl leading-none text-gold-600">
          {String(index + 1).padStart(2, '0')}
        </span>
        <h3 className="mt-1 font-display text-display-sm font-semibold">{step.title}</h3>
        <p className="mt-2 text-lead text-espresso-700">{step.summary}</p>
        <ul className="mt-5 space-y-2.5">
          {step.points.map((p) => (
            <li key={p} className="flex gap-3 text-[0.95rem] text-espresso-600">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold-600" />
              {p}
            </li>
          ))}
        </ul>
      </div>

      <div className={cn('mt-8 md:mt-0', textFirst ? 'md:order-3 md:pl-6' : 'md:order-1 md:pr-6')}>
        <div className="relative">
          <div aria-hidden="true" className={cn('absolute -inset-2.5 border border-gold/50', leaf)} />
          <div data-tl-media className="relative">
            <HoverImageCard
              tone="light"
              image={step.image}
              hoverImage={step.hoverImage}
              alt={step.imageAlt}
              className={cn('aspect-4/3 w-full', leaf)}
            />
          </div>
        </div>
      </div>
    </li>
  )
}

export default function ProcessTimeline() {
  const root = useRef(null)
  useProcessTimeline(root)
  const { timeline, steps } = processPage

  return (
    <Section tone="paper" id="journey" aria-labelledby="journey-title" className="scroll-mt-24">
      <div ref={root}>
        <OrnateHeading id="journey-title" title={timeline.title} description={timeline.description} />

        <div data-tl className="relative mt-16">
          {/* spine: faint track + gold fill that grows with scroll */}
          <div
            aria-hidden="true"
            className="absolute top-7 bottom-7 left-7 w-px -translate-x-1/2 bg-gold/25 md:left-1/2"
          >
            <div data-tl-line className="size-full origin-top bg-gold-600" />
          </div>

          <ol className="relative space-y-16 md:space-y-28">
            {steps.map((s, i) => (
              <Step key={s.id} step={s} index={i} />
            ))}
          </ol>
        </div>

        <p className="mx-auto mt-16 max-w-2xl text-center text-sm text-espresso-600">{timeline.note}</p>
      </div>
    </Section>
  )
}
