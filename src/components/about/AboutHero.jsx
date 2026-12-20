import { ArrowRight } from 'lucide-react'
import { about } from '@/config/about'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import Eyebrow from '@/components/ui/Eyebrow'
import SmartImage from '@/components/ui/SmartImage'

export default function AboutHero() {
  const { hero } = about
  return (
    <section className="relative overflow-hidden bg-ivory-100 pt-28 text-espresso lg:pt-0">
      {/* Image: stacked on mobile, right-hand backdrop on desktop */}
      <div className="relative mt-10 aspect-16/10 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-[62%]">
        <SmartImage tone="light" src={hero.image} alt={hero.imageAlt} className="size-full object-cover" />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-linear-to-r from-ivory-100 via-ivory-100/40 to-transparent lg:block"
        />
      </div>

      <Container className="relative order-first lg:flex lg:min-h-136 lg:items-center lg:pt-28 lg:pb-16">
        <div className="max-w-xl">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="mt-6 text-display-lg font-semibold">{hero.title}</h1>
          <p className="mt-6 max-w-md text-lead text-espresso-700">{hero.text}</p>
          <Button href="#story" icon={ArrowRight} className="mt-8">
            {hero.cta}
          </Button>
        </div>
      </Container>
    </section>
  )
}
