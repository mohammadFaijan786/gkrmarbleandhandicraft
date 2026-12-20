import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, Gem, Ruler, Sparkles, ZoomIn } from 'lucide-react'
import { getPage } from '@/config/site'
import { stores } from '@/config/content'
import { projects } from '@/config/editorial'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { useEnquiry } from '@/hooks/useEnquiry'
import PageHero from '@/components/ui/PageHero'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import SmartImage from '@/components/ui/SmartImage'
import Button from '@/components/ui/Button'
import StoreCard from '@/components/cards/StoreCard'
import EditorialDialog from '@/components/editorial/EditorialDialog'
import EditorialCta from '@/components/editorial/EditorialCta'
import FilterTabs from '@/components/editorial/FilterTabs'
import { cn } from '@/lib/cn'

const stops = [projects[0], projects[1], projects[2], projects[3], projects[4], projects[5]]
const experiences = [
  { icon: Gem, title: 'Discover the stone', text: 'Compare marble tones, finishes and decorative details to find a style that speaks to you.' },
  { icon: Sparkles, title: 'Explore the craftsmanship', text: 'Look closely at carved pillars, relief work, patterns and ornamental compositions.' },
  { icon: Ruler, title: 'Plan your design', text: 'Bring dimensions and inspiration so that your consultation can focus on your unique space.' },
]
const verifiedStores = stores.filter((s) => s.address && !/to be added/i.test(s.address) && !/^City (one|two)$/i.test(s.city))
const cities = ['All locations', ...new Set(verifiedStores.map((s) => s.city))]

export default function ExperienceCentre() {
  usePageMeta(getPage('experience-centre'))
  const root = useRef(null)
  useScrollReveal(root)
  const { openWith } = useEnquiry()
  const [index, setIndex] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const [city, setCity] = useState(cities[0])
  const active = stops[index]
  const move = (delta) => setIndex((i) => (i + delta + stops.length) % stops.length)
  const book = () => openWith({ message: 'I would like to schedule an experience centre visit. Please share the location and available times.' })
  const visibleStores = city === cities[0] ? verifiedStores : verifiedStores.filter((s) => s.city === city)
  return (
    <div ref={root}>
      <PageHero eyebrow="Experience GKR" title="Feel the Beauty of Marble" text="Discover the textures, details and possibilities of handcrafted stone. Explore our design gallery and plan a personal consultation." image="/images/shop/hero.webp" imageAlt="Elegant carved marble temple" cta={{ label: 'Schedule a visit', onClick: book }} />
      <Section tone="paper">
        <SectionHeading eyebrow="A closer look" title="Experience the art in every detail" description="Take a guided look through our marble design gallery. Explore each creation and enlarge the image to see its character up close." tone="light" align="center" reveal />
        <div data-reveal className="mt-12 grid overflow-hidden border border-gold/30 bg-espresso text-ivory lg:grid-cols-[1.35fr_1fr]">
          <div className="relative min-h-80 overflow-hidden bg-espresso-950 sm:min-h-120">
            <SmartImage key={active.id} src={active.image} alt={active.title} className="absolute inset-0 size-full animate-rise object-contain" />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-espresso-950/85 p-4 sm:p-5">
              <span aria-live="polite" className="text-sm tabular-nums tracking-widest text-ivory">{String(index + 1).padStart(2, '0')} / {String(stops.length).padStart(2, '0')}</span>
              <div className="flex gap-2"><button type="button" aria-label="Previous design" onClick={() => move(-1)} className="grid size-11 place-items-center border border-gold/50 hover:bg-gold/25"><ArrowLeft className="size-5" /></button><button type="button" aria-label="Next design" onClick={() => move(1)} className="grid size-11 place-items-center border border-gold/50 hover:bg-gold/25"><ArrowRight className="size-5" /></button><button type="button" aria-label="Enlarge design photo" onClick={() => setExpanded(true)} className="grid size-11 place-items-center border border-gold/50 hover:bg-gold/25"><ZoomIn className="size-5" /></button></div>
            </div>
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
            <div key={active.id} className="animate-rise" aria-live="polite"><p className="text-xs uppercase tracking-[0.2em] text-gold-300">{active.category}</p><h3 className="mt-4 text-display-md">{active.title}</h3><p className="mt-4 text-stone-300">{active.description}</p><ul className="mt-6 space-y-3">{active.features.map((feature) => <li key={feature} className="border-b border-gold/20 pb-3 text-sm text-ivory">{feature}</li>)}</ul></div>
            <div className="mt-8 grid grid-cols-6 gap-2" role="group" aria-label="Select a gallery design">{stops.map((stop, i) => <button type="button" key={stop.id} aria-label={stop.title} aria-pressed={index === i} onClick={() => setIndex(i)} className={cn('aspect-square overflow-hidden border-2 transition-opacity', index === i ? 'border-gold opacity-100' : 'border-transparent opacity-60 hover:opacity-100')}><SmartImage src={stop.image} alt="" className="size-full object-cover" /></button>)}</div>
          </div>
        </div>
        <p className="mt-4 text-center text-sm text-espresso-600">Photo-based design gallery · Explore the details at your own pace.</p>
      </Section>
      <Section tone="light">
        <SectionHeading eyebrow="Your experience" title="Discover, explore and design" description="Make the most of your visit with a conversation about materials, craftsmanship and your space." tone="light" align="center" reveal />
        <div className="mt-12 grid gap-5 md:grid-cols-3">{experiences.map(({ icon: Icon, title, text }) => <article key={title} data-reveal className="border border-gold/30 bg-cream p-8 transition-colors duration-300 hover:border-gold-600"><Icon className="size-9 text-gold-700" strokeWidth={1.25} /><h3 className="mt-6 text-display-sm">{title}</h3><p className="mt-3 text-espresso-600">{text}</p></article>)}</div>
      </Section>
      <Section tone="paper" id="visit" className="scroll-mt-24">
        <SectionHeading eyebrow="Plan your visit" title="Meet us in person" description="Arrange a consultation and discuss your marble temple requirements with our team." tone="light" reveal />
        {verifiedStores.length ? <><div className="mt-8"><FilterTabs categories={cities} value={city} onChange={setCity} label="Filter locations" /></div><div className="mt-8 space-y-6">{visibleStores.map((store) => <StoreCard key={store.id} store={store} />)}</div></> : <div data-reveal className="mt-10 grid items-center gap-8 border border-gold/30 bg-white p-6 md:grid-cols-2 md:p-10"><SmartImage src="/images/process/step-5.webp" alt="Marble temple design detail" className="aspect-4/3 w-full object-cover" /><div><CalendarDays className="size-9 text-gold-700" strokeWidth={1.25} /><h3 className="mt-4 text-display-sm">Arrange a personal consultation</h3><p className="mt-4 text-espresso-600">Request a visit to confirm the showroom location, availability and consultation time. Bring photographs, measurements and any design references you have.</p><Button className="mt-7" icon={ArrowRight} onClick={book}>Request a visit</Button></div></div>}
      </Section>
      <EditorialCta title="See the possibilities for your home" text="Let us help you imagine a sacred space that feels uniquely yours." />
      {expanded && <EditorialDialog title={active.title} onClose={() => setExpanded(false)}><SmartImage src={active.image} alt={active.title} className="mx-auto max-h-[62dvh] w-full object-contain" /><h2 className="mt-5 text-center text-display-sm">{active.title}</h2></EditorialDialog>}
    </div>
  )
}
