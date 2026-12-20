import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { processPage } from '@/config/processPage'
import { useEnquiry } from '@/hooks/useEnquiry'
import { cn } from '@/lib/cn'
import Button from '@/components/ui/Button'
import Section from '@/components/ui/Section'

/** One-open-at-a-time accordion. Height animates via the grid-rows trick; closed panels are `inert` (not focusable/readable). */
export default function ProcessFaq() {
  const { faq } = processPage
  const { open } = useEnquiry()
  const uid = useId()
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <Section tone="paper" aria-labelledby="faq-title">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="faq-title" className="text-display-md">
            {faq.title}
          </h2>
          <p className="mt-4 max-w-sm text-lead text-espresso-700">{faq.text}</p>
          <Button onClick={open} variant="outline-dark" className="mt-8">
            {faq.cta}
          </Button>
        </div>

        <ul className="border-t border-gold/30">
          {faq.items.map((item, i) => {
            const isOpen = openIndex === i
            const panelId = `${uid}-panel-${i}`
            const buttonId = `${uid}-button-${i}`
            return (
              <li key={item.q} data-reveal className="border-b border-gold/30">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className="font-display text-xl font-semibold leading-snug transition-colors duration-300 group-hover:text-gold-700 md:text-2xl">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'grid size-9 shrink-0 place-items-center rounded-full border border-gold/50 transition-[rotate,background-color] duration-500 ease-luxe group-hover:border-gold',
                        isOpen ? 'rotate-45 bg-gold-600 text-cream' : 'bg-transparent',
                      )}
                    >
                      <Plus className="size-4" strokeWidth={1.75} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={cn(
                    'grid transition-[grid-template-rows] duration-500 ease-luxe',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p className="max-w-xl pb-6 text-espresso-700">{item.a}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
