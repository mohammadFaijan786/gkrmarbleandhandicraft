import { lazy, Suspense, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Flower2,
  Gem,
  Hammer,
  Landmark,
  Layers,
  MessageCircle,
  PencilRuler,
  Settings,
  Shapes,
  Truck,
} from 'lucide-react'
import { getPage } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { useHomeAnimations } from '@/hooks/useHomeAnimations'
import { useEnquiry } from '@/hooks/useEnquiry'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import OrnateHeading from '@/components/ui/OrnateHeading'
import SmartImage from '@/components/ui/SmartImage'
import ProductShowcase from '@/components/sections/ProductShowcase'
import StoresSection from '@/components/sections/StoresSection'
import { creations, featuredProjects, homeCta, homeHero, homeTemples, poojaRooms, processSteps } from '@/config/content'

// three.js is heavy: keep it out of the initial bundle.
const HeroScene = lazy(() => import('@/components/three/HeroScene'))

const trustIcons = { gem: Gem, tools: Hammer, truck: Truck }
const creationIcons = {
  'home-mandirs': Landmark,
  'jain-temples': Flower2,
  'marble-murtis': Shapes,
  'stone-decor': Gem,
}
const stepIcons = {
  discover: MessageCircle,
  design: PencilRuler,
  handcraft: Hammer,
  assemble: Layers,
  install: Settings,
}

export default function Home() {
  const root = useRef(null)
  const heroProgress = useRef(0) // 0..1, written by GSAP, read by the 3D hero
  const { open: openEnquiry } = useEnquiry()
  usePageMeta(getPage('home'))
  useScrollReveal(root)
  useHomeAnimations(root, heroProgress)

  return (
    <div ref={root}>
      {/* scroll progress */}
      <div
        data-progress
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-60 h-0.5 origin-left scale-x-0 bg-gold-600"
      />

      {/* ============ HERO ============ */}
      <section data-hero-section className="relative isolate overflow-hidden pt-24 sm:pt-28 lg:pt-0">
        {/* Visual: top on mobile, right side fading into cream on desktop */}
        <div
          className={
            'relative h-96 sm:h-112 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[64%] ' +
            '[mask-image:linear-gradient(to_bottom,#000_70%,transparent)] ' +
            'lg:[mask-image:linear-gradient(to_right,transparent_0%,#000_42%)]'
          }
        >
          <div data-hero-media className="absolute inset-0">
            <SmartImage
              src={homeHero.image}
              alt="Hand-carved white marble temple glowing in a home pooja room"
              loading="eager"
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover"
            />
            <Suspense fallback={null}>
              <HeroScene image={homeHero.image} scrollRef={heroProgress} className="absolute inset-0" />
            </Suspense>
          </div>
        </div>

        <Container className="relative z-10 pb-14 lg:flex lg:min-h-184 lg:items-center lg:pt-40 lg:pb-20">
          <div data-hero-copy className="-mt-10 max-w-xl lg:mt-0 lg:max-w-136">
            <p
              data-hero="eyebrow"
              className="flex items-center gap-4 text-[0.72rem] font-medium uppercase tracking-[0.3em] text-gold-700"
            >
              {homeHero.eyebrow}
              <span className="h-px w-16 bg-gold-600" aria-hidden="true" />
            </p>

            <h1 className="mt-6 text-display-lg">
              <span className="sr-only">{homeHero.title}</span>
              <span aria-hidden="true">
                {homeHero.title.split(' ').map((word, i) => (
                  <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                    <span data-hero-word className="inline-block will-change-transform">
                      {word}
                    </span>
                  </span>
                ))}
              </span>
            </h1>

            <p data-hero="lead" className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-espresso">
              {homeHero.description}
            </p>

            <div data-hero="cta" className="mt-8 flex flex-wrap gap-4">
              <Button to="/collections" size="lg" icon={ArrowRight}>
                Explore Creations
              </Button>
              <Button variant="outline-dark" size="lg" onClick={openEnquiry}>
                Design Your Temple
              </Button>
            </div>

            <ul data-hero="trust" className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              {homeHero.trust.map((t, i) => {
                const Icon = trustIcons[t.id]
                return (
                  <li key={t.id} className="flex items-center gap-6">
                    {i > 0 && <span className="hidden h-8 w-px bg-gold/40 sm:block" aria-hidden="true" />}
                    <span className="flex items-center gap-3">
                      <Icon className="size-7 text-gold-600" strokeWidth={1.25} aria-hidden="true" />
                      <span className="text-xs leading-tight text-espresso">
                        {t.label}
                        <br />
                        {t.sub}
                      </span>
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </Container>
      </section>

      {/* ============ OUR CREATIONS ============ */}
      <section aria-labelledby="creations-title" className="bg-cream py-16 md:py-20">
        <Container>
          <OrnateHeading
            id="creations-title"
            title="Our Creations"
            description="A refined collection of marble temples and stone artworks for every sacred space."
          />

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {creations.map((c) => {
              const Icon = creationIcons[c.id]
              return (
                <li key={c.id}>
                  <Link
                    to={c.to}
                    data-card
                    className="group block h-full overflow-hidden border border-gold/25 bg-white shadow-[0_18px_40px_-28px_rgba(48,37,29,0.45)] transition-shadow duration-500 hover:shadow-[0_28px_50px_-24px_rgba(122,92,46,0.55)]"
                  >
                    <div className="relative aspect-4/3 overflow-hidden bg-cream-200">
                      <SmartImage
                        src={c.image}
                        alt={c.title}
                        data-card-img
                        className="absolute inset-0 size-full object-cover object-top transition-[scale] duration-1000 ease-luxe group-hover:scale-105"
                      />
                    </div>
                    <div className="flex gap-4 p-5">
                      <Icon className="mt-1 size-7 shrink-0 text-gold-600" strokeWidth={1.25} aria-hidden="true" />
                      <div>
                        <h3 className="flex items-center gap-2 font-display text-2xl leading-tight">
                          {c.title}
                          <ArrowRight
                            className="size-4 -translate-x-1 text-gold-700 opacity-0 transition-[opacity,translate] duration-500 ease-luxe group-hover:translate-x-0 group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </h3>
                        <p className="mt-1.5 text-[0.82rem] leading-snug text-espresso-600">{c.description}</p>
                      </div>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>

      {/* ============ FEATURED PROJECTS ============ */}
      <section aria-labelledby="projects-title" className="bg-cream-200 py-14 md:py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-[17rem_1fr]">
          <div data-project-copy>
            <h2 id="projects-title" className="font-display text-display-sm">
              Featured Projects
            </h2>
            <p className="mt-3 max-w-56 text-[0.9rem] text-espresso-600">
              A glimpse of our completed marble craftsmanship.
            </p>
            <Button to="/projects" variant="outline-dark" size="sm" icon={ArrowRight} className="mt-6">
              View All Projects
            </Button>
          </div>

          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {featuredProjects.map((p) => (
              <li key={p.id}>
                <div data-project className="relative aspect-4/3 overflow-hidden bg-cream-300 lg:aspect-3/4">
                  <SmartImage
                    src={p.image}
                    alt={p.alt}
                    data-parallax
                    className="absolute -top-[12%] left-0 h-[124%] w-full object-cover"
                  />
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ============ OUR PROCESS ============ */}
      <section data-process aria-labelledby="process-title" className="bg-cream py-16 md:py-20">
        <Container>
          <OrnateHeading
            id="process-title"
            title="Our Process"
            description="From your idea to a beautiful reality, a seamless and personalized journey."
          />

          <div className="relative mt-14">
            {/* dotted connector, drawn on scroll (desktop) */}
            <div
              aria-hidden="true"
              className="absolute inset-x-[10%] top-7 hidden h-px opacity-25 md:block"
              style={{
                backgroundImage: 'radial-gradient(circle, var(--color-gold-700) 1.4px, transparent 1.8px)',
                backgroundSize: '9px 3px',
              }}
            />
            <div
              aria-hidden="true"
              data-process-line
              className="absolute inset-x-[10%] top-7 hidden h-px md:block"
              style={{
                backgroundImage: 'radial-gradient(circle, var(--color-gold-700) 1.4px, transparent 1.8px)',
                backgroundSize: '9px 3px',
              }}
            />

            <ol className="relative grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-5">
              {processSteps.map((s, i) => {
                const Icon = stepIcons[s.id]
                return (
                  <li key={s.id} data-step className="text-center">
                    <span
                      data-step-icon
                      className="mx-auto grid size-14 place-items-center rounded-full bg-cream-300 text-gold-700 ring-8 ring-cream"
                    >
                      <Icon className="size-6" strokeWidth={1.4} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-xl">
                      {String(i + 1).padStart(2, '0')}. {s.title}
                    </h3>
                    <p className="mx-auto mt-1.5 max-w-44 text-[0.82rem] leading-snug text-espresso-600">
                      {s.description}
                    </p>
                  </li>
                )
              })}
            </ol>
          </div>
        </Container>
      </section>

      {/* ============ EXISTING GKR SECTIONS (kept) ============ */}
      <div data-reveal>
        <ProductShowcase
          tone="light"
          title="Pooja rooms, sized to your home"
          description="Choose by the space you have. Each room is designed, carved and fitted to order."
          items={poojaRooms}
        />
      </div>
      <div data-reveal>
        <ProductShowcase
          tone="paper"
          title="Home temples by width"
          description="Freestanding marble temples from compact to grand."
          items={homeTemples}
        />
      </div>
      <div data-reveal>
        <StoresSection tone="light" />
      </div>

      {/* ============ CUSTOM DESIGN CTA ============ */}
      <section aria-labelledby="cta-title" className="bg-cream pb-16 pt-4 md:pb-20">
        <Container>
          <div
            data-cta
            className="relative isolate overflow-hidden border border-gold/30 bg-linear-to-r from-cream-300 via-cream-200 to-cream-300"
          >
            <div className="absolute inset-y-0 left-0 -z-10 w-1/2 overflow-hidden opacity-35 mix-blend-multiply [mask-image:linear-gradient(to_right,#000,transparent)]">
              <SmartImage
                src={homeCta.image}
                alt=""
                data-parallax
                className="absolute -top-[12%] left-0 h-[124%] w-full object-cover"
              />
            </div>

            <div className="flex flex-col items-center justify-between gap-6 px-6 py-10 text-center md:flex-row md:px-14 md:text-left">
              <div className="md:ml-auto md:max-w-lg">
                <h2 id="cta-title" className="font-display text-display-sm">
                  {homeCta.title}
                </h2>
                <p className="mt-2 text-[0.9rem] text-espresso-600">{homeCta.description}</p>
              </div>
              <Button onClick={openEnquiry} size="lg" icon={ArrowRight} className="md:ml-8">
                {homeCta.button}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
