import { processPage } from '@/config/processPage'
import OrnateHeading from '@/components/ui/OrnateHeading'
import Section from '@/components/ui/Section'

export default function ProcessReady() {
  const { ready } = processPage
  return (
    <Section tone="light" aria-labelledby="ready-title">
      <div data-reveal>
        <OrnateHeading id="ready-title" title={ready.title} description={ready.description} />
      </div>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ready.items.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            data-reveal
            className="group border border-gold/30 bg-cream px-6 py-8 text-center transition-[translate,border-color,box-shadow] duration-500 ease-luxe hover:-translate-y-1.5 hover:border-gold hover:shadow-lg hover:shadow-espresso/10"
          >
            <span className="mx-auto grid size-14 place-items-center rounded-full border border-gold/50 bg-ivory text-gold-700 transition-colors duration-500 ease-luxe group-hover:bg-gold-600 group-hover:text-cream">
              <Icon className="size-6" strokeWidth={1.4} aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-display text-xl font-semibold leading-tight">{title}</h3>
            <p className="mt-2 text-sm text-espresso-600">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
