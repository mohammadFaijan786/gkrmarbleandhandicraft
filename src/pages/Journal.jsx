import { useRef, useState } from 'react'
import { ArrowRight, BookOpen } from 'lucide-react'
import { articles } from '@/config/editorial'
import { getPage } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import PageHero from '@/components/ui/PageHero'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import SmartImage from '@/components/ui/SmartImage'
import Button from '@/components/ui/Button'
import FilterTabs from '@/components/editorial/FilterTabs'
import EditorialDialog from '@/components/editorial/EditorialDialog'
import EditorialCta from '@/components/editorial/EditorialCta'

const categories = ['All articles', ...new Set(articles.map((a) => a.category))]
export default function Journal() {
  usePageMeta(getPage('journal'))
  const root = useRef(null)
  useScrollReveal(root)
  const [category, setCategory] = useState(categories[0])
  const [selected, setSelected] = useState(null)
  const featured = articles[0]
  const visible = category === categories[0] ? articles : articles.filter((a) => a.category === category)
  return (
    <div ref={root}>
      <PageHero eyebrow="The GKR journal" title="Stories Carved in Stone" text="Thoughtful guides on sacred spaces, natural marble, timeless design and the details that make a temple truly personal." image="/images/process/step-3.webp" imageAlt="Decorative marble temple carvings" cta={{ label: 'Explore the journal', href: '#journal-articles' }} />
      <Section tone="light">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <button data-reveal type="button" onClick={() => setSelected(featured)} aria-label={`Read ${featured.title}`} className="group aspect-4/3 overflow-hidden bg-cream-200"><SmartImage src={featured.image} alt="Marble pooja room" className="size-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105" /></button>
          <div data-reveal><p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-700"><BookOpen className="size-4" /> Featured guide</p><h2 className="mt-5 text-display-md">{featured.title}</h2><p className="mt-5 text-lead text-espresso-600">{featured.description} Discover the practical considerations that help turn a vision into a space for worship.</p><Button variant="outline-dark" icon={ArrowRight} className="mt-8" onClick={() => setSelected(featured)}>Read the guide</Button></div>
        </div>
      </Section>
      <Section id="journal-articles" tone="paper" className="scroll-mt-24">
        <SectionHeading eyebrow="Ideas & inspiration" title="Read, discover, imagine" description="Practical advice and design inspiration for your marble creations." tone="light" align="center" reveal />
        <div className="mt-10" data-reveal><FilterTabs categories={categories} value={category} onChange={setCategory} /></div>
        <p aria-live="polite" className="mt-6 text-sm text-espresso-600">{visible.length} article{visible.length === 1 ? '' : 's'}</p>
        <div key={category} className="mt-5 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((a, i) => <article key={a.id} style={{ animationDelay: `${i * 80}ms` }} className="group flex animate-rise flex-col border border-gold/25 bg-white">
            <button type="button" aria-label={`Read ${a.title}`} onClick={() => setSelected(a)} className="aspect-4/3 overflow-hidden"><SmartImage src={a.image} alt={a.title} className="size-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105" /></button>
            <div className="flex flex-1 flex-col p-6"><p className="text-xs uppercase tracking-[0.16em] text-gold-700">{a.category}</p><h3 className="mt-3 text-display-sm">{a.title}</h3><p className="mb-6 mt-3 text-sm text-espresso-600">{a.description}</p><button type="button" onClick={() => setSelected(a)} className="mt-auto flex w-fit items-center gap-2 border-b border-gold/50 pb-1 text-sm font-medium text-gold-700 hover:text-espresso">Read article <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></button></div>
          </article>)}
        </div>
      </Section>
      <EditorialCta title="Inspired to create your own sacred space?" text="Our design team can help you explore materials, layouts and details." />
      {selected && <EditorialDialog title={selected.title} onClose={() => setSelected(null)}><article className="mx-auto max-w-3xl"><SmartImage src={selected.image} alt={selected.title} className="aspect-16/9 w-full object-cover" /><p className="mt-7 text-xs uppercase tracking-[0.2em] text-gold-700">{selected.category}</p><h2 className="mt-3 text-display-md">{selected.title}</h2><p className="mt-4 text-lead text-espresso-600">{selected.description}</p>{selected.sections.map(([heading, text]) => <section key={heading} className="mt-8 border-t border-gold/25 pt-6"><h3 className="text-display-sm">{heading}</h3><p className="mt-3 text-espresso-600">{text}</p></section>)}<Button onClick={() => setSelected(null)} variant="outline-dark" className="mt-9">Back to journal</Button></article></EditorialDialog>}
    </div>
  )
}
