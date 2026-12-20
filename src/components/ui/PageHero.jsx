import { ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import Eyebrow from '@/components/ui/Eyebrow'
import SmartImage from '@/components/ui/SmartImage'

/**
 * Light page hero: copy on the left, photo fading in from the right (stacked on mobile).
 * `cta` = { label, href | to | onClick }. Text rises in on load (CSS only, off for reduced motion).
 */
export default function PageHero({ eyebrow, title, text, image, imageAlt, cta }) {
  const { label, ...ctaProps } = cta ?? {}
  return (
    <section className="relative flex flex-col overflow-hidden bg-ivory-100 pt-32 text-espresso lg:block lg:pt-0">
      <div className="relative mt-10 aspect-16/10 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-[62%]">
        <SmartImage
          loading="eager"
          fetchPriority="high"
          src={image}
          alt={imageAlt}
          className="size-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-linear-to-r from-ivory-100 via-ivory-100/40 to-transparent lg:block"
        />
      </div>

      <Container className="relative order-first lg:flex lg:min-h-136 lg:items-center lg:pt-36 lg:pb-16">
        <div className="max-w-xl">
          <Eyebrow className="animate-rise">{eyebrow}</Eyebrow>
          <h1 className="mt-6 animate-rise text-display-lg font-semibold [animation-delay:120ms]">{title}</h1>
          <p className="mt-6 max-w-md animate-rise text-lead text-espresso-700 [animation-delay:240ms]">{text}</p>
          {label && (
            <div className="mt-8 animate-rise [animation-delay:360ms]">
              <Button icon={ArrowRight} {...ctaProps}>
                {label}
              </Button>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
