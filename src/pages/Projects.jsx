import { useRef, useState } from 'react'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { projects } from '@/config/editorial'
import { getPage } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { useEnquiry } from '@/hooks/useEnquiry'
import PageHero from '@/components/ui/PageHero'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import SmartImage from '@/components/ui/SmartImage'
import Button from '@/components/ui/Button'
import FilterTabs from '@/components/editorial/FilterTabs'
import EditorialDialog from '@/components/editorial/EditorialDialog'
import EditorialCta from '@/components/editorial/EditorialCta'

const categories = ['All projects', ...new Set(projects.map((p) => p.category))]

export default function Projects() {
  usePageMeta(getPage('projects'))
  const root = useRef(null)
  useScrollReveal(root)
  const { open, openWith } = useEnquiry()
  const [category, setCategory] = useState(categories[0])
  const [selected, setSelected] = useState(null)
  const visible = category === categories[0] ? projects : projects.filter((p) => p.category === category)

  return (
    <div ref={root}>
      <PageHero eyebrow="Our portfolio" title="Sacred Spaces, Timeless Stories" text="Explore the beauty of marble through intricate temple designs, serene prayer rooms and distinctive stone art." image="/images/shop/hero.webp" imageAlt="Carved marble temple in a softly lit prayer room" cta={{ label: 'Discuss your project', onClick: open }} />
      <Section tone="paper">
        <SectionHeading eyebrow="Designed with devotion" title="Explore our work" description="Discover design inspiration for your own sacred space, from ornamental mandirs to expressive stone details." align="center" tone="light" reveal />
        <div className="mt-10" data-reveal><FilterTabs categories={categories} value={category} onChange={setCategory} /></div>
        <p aria-live="polite" className="mt-6 text-sm text-espresso-600">Showing {visible.length} design{visible.length === 1 ? '' : 's'}</p>
        <div key={category} className="mt-5 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <button key={p.id} type="button" onClick={() => setSelected(p)} style={{ animationDelay: `${i * 80}ms` }} className="group animate-rise text-left">
              <div className="relative aspect-4/5 overflow-hidden bg-cream-200">
                <SmartImage src={p.image} alt={p.title} className="size-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105 group-focus-visible:scale-105" />
                <span className="absolute bottom-4 right-4 grid size-12 place-items-center bg-cream text-espresso transition-colors group-hover:bg-gold"><ArrowUpRight className="size-5" /></span>
              </div>
              <div className="border-b border-gold/25 pb-5 pt-5"><p className="text-xs uppercase tracking-[0.18em] text-gold-700">{p.category}</p><h3 className="mt-2 text-display-sm">{p.title}</h3><p className="mt-2 text-sm text-espresso-600">{p.description}</p></div>
            </button>
          ))}
        </div>
      </Section>
      <Section tone="light">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal className="relative aspect-4/3 overflow-hidden border border-gold/30"><SmartImage src="/images/process/step-3.webp" alt="Close view of ornate marble carving" className="size-full object-cover" /></div>
          <div data-reveal><SectionHeading eyebrow="Made for your space" title="Every detail begins with a conversation" description="Your requirements, dimensions and design preferences shape the next steps. Explore how an idea becomes a temple designed for your home." tone="light" /><Button to="/process" variant="outline-dark" icon={ArrowRight} className="mt-8">Explore our process</Button></div>
        </div>
      </Section>
      <EditorialCta title="Your vision. A space of your own." text="Share your inspiration with us and begin planning your marble temple." />
      {selected && <EditorialDialog title={selected.title} onClose={() => setSelected(null)}>
        <div className="grid items-start gap-7 md:grid-cols-2"><div className="space-y-3"><SmartImage src={selected.image} alt={selected.title} className="aspect-4/5 w-full object-cover" /><SmartImage src={selected.detailImage} alt={`${selected.title} detail`} className="aspect-16/9 w-full object-cover" /></div><div><p className="text-xs uppercase tracking-[0.2em] text-gold-700">{selected.category}</p><h2 className="mt-3 text-display-md">{selected.title}</h2><p className="mt-4 text-espresso-600">{selected.description}</p><h3 className="mt-8 text-display-sm">Design details</h3><ul className="mt-4 space-y-3">{selected.features.map((feature) => <li key={feature} className="border-b border-gold/20 pb-3 text-sm">{feature}</li>)}</ul><Button className="mt-8" icon={ArrowRight} onClick={() => { const p = selected; setSelected(null); openWith({ interest: p.interest, message: `I am interested in a design inspired by ${p.title}.` }) }}>Enquire about this design</Button></div></div>
      </EditorialDialog>}
    </div>
  )
}
