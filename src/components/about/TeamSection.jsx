import { about } from '@/config/about'
import Eyebrow from '@/components/ui/Eyebrow'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import HoverImageCard from '@/components/ui/HoverImageCard'

export default function TeamSection() {
  const { team } = about
  return (
    <Section tone="paper" spacing="tight" id="team" className="scroll-mt-20">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="text-center">
          <Eyebrow align="center">{team.eyebrow}</Eyebrow>
          <SectionHeading tone="light" title={team.title} align="center" className="mt-5" />
          <p className="mx-auto mt-4 max-w-md text-espresso-700">{team.text}</p>

          <ul className="mt-10 grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:divide-x sm:divide-gold/30">
            {team.points.map(({ icon: Icon, label }) => (
              <li key={label} className="group flex flex-col items-center gap-3 px-3">
                <span className="grid size-14 place-items-center rounded-full border border-gold/50 bg-ivory text-gold-700 transition-colors duration-500 ease-luxe group-hover:bg-gold group-hover:text-espresso-950">
                  <Icon className="size-6" strokeWidth={1.25} aria-hidden="true" />
                </span>
                <span className="text-sm leading-snug text-espresso-700">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div aria-hidden="true" className="absolute -inset-2 rounded-3xl border border-gold/60" />
          <HoverImageCard
            tone="light"
            image={team.image}
            hoverImage={team.hoverImage}
            alt={team.imageAlt}
            className="relative aspect-16/10 w-full rounded-3xl"
          />
        </div>
      </div>
    </Section>
  )
}
