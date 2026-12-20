import { about } from '@/config/about'
import Eyebrow from '@/components/ui/Eyebrow'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'

export default function WhyChooseUs() {
  const { why } = about
  return (
    <Section tone="paper" spacing="tight">
      <Eyebrow align="center">{why.eyebrow}</Eyebrow>
      <SectionHeading tone="light" title={why.title} align="center" className="mt-5" />
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {why.items.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="group border border-gold/30 bg-ivory px-6 py-8 text-center transition-[transform,border-color,background-color,box-shadow] duration-500 ease-luxe hover:-translate-y-1.5 hover:border-gold hover:bg-ivory-100 hover:shadow-lg hover:shadow-espresso/10"
          >
            <Icon
              className="mx-auto size-8 text-gold-700 transition-transform duration-500 ease-luxe group-hover:scale-110"
              strokeWidth={1.25}
              aria-hidden="true"
            />
            <h3 className="mt-4 font-display text-xl font-semibold leading-tight">{title}</h3>
            <p className="mt-2 text-sm text-espresso-600">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
