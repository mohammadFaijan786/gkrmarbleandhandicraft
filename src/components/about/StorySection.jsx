import { ArrowRight } from 'lucide-react'
import { about } from '@/config/about'
import Button from '@/components/ui/Button'
import Eyebrow from '@/components/ui/Eyebrow'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import HoverImageCard from '@/components/ui/HoverImageCard'

const leaf = 'rounded-tl-[4rem] rounded-br-[4rem]'

export default function StorySection() {
  const { story } = about
  return (
    <Section tone="paper" spacing="tight" id="story" className="scroll-mt-20">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-5">
          <div aria-hidden="true" className={`absolute -inset-3 border border-gold/60 ${leaf}`} />
          <HoverImageCard
            tone="light"
            image={story.image}
            hoverImage={story.hoverImage}
            alt={story.imageAlt}
            className={`relative aspect-4/3 w-full ${leaf}`}
          />
        </div>

        <div className="lg:col-span-4">
          <Eyebrow>{story.eyebrow}</Eyebrow>
          <SectionHeading tone="light" title={story.title} className="mt-5" />
          <p className="mt-5 text-espresso-700">{story.text}</p>
          <Button href="#team" variant="outline-dark" size="sm" icon={ArrowRight} className="mt-7">
            {story.cta}
          </Button>
        </div>

        <ul className="space-y-8 border-gold/30 lg:col-span-3 lg:border-l lg:pl-10">
          {story.stats.map(({ icon: Icon, value, label }) => (
            <li key={label} className="group flex items-center gap-5">
              <span className="grid size-16 shrink-0 place-items-center rounded-full border border-gold/50 bg-ivory text-gold-700 transition-colors duration-500 ease-luxe group-hover:bg-gold group-hover:text-espresso-950">
                <Icon className="size-7" strokeWidth={1.25} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-display text-3xl font-semibold leading-none">{value}</span>
                <span className="mt-1 block text-sm text-espresso-600">{label}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
