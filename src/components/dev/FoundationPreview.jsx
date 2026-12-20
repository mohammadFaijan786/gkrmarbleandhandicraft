import { cn } from '@/lib/cn'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'

const swatches = [
  { name: 'Espresso', hex: '#30251D', className: 'bg-espresso text-ivory border border-gold/30' },
  { name: 'Ivory', hex: '#EDE5D8', className: 'bg-ivory text-espresso' },
  { name: 'Gold', hex: '#B28A50', className: 'bg-gold text-espresso-950' },
  { name: 'Stone Grey', hex: '#A69A89', className: 'bg-stone text-espresso-950' },
]

/** TEMPORARY. Delete this file and its import in pages/Home.jsx when building the real Home page. */
export default function FoundationPreview() {
  return (
    <>
      <Section tone="deep">
        <SectionHeading
          reveal
          title="Colour"
          description="Four brand colours, each with the tints needed for surfaces, borders and hover states."
        />
        <ul className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {swatches.map((s) => (
            <li key={s.name} data-reveal className={cn('flex aspect-4/3 flex-col justify-end p-5', s.className)}>
              <span className="font-display text-2xl">{s.name}</span>
              <span className="text-sm opacity-80">{s.hex}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="light">
        <SectionHeading
          reveal
          tone="light"
          title="Typography"
          description="Cormorant Garamond carries every heading. Inter handles body copy, forms and interface text."
        />
        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <div data-reveal className="space-y-6">
            <p className="text-display-xl font-display">Marble</p>
            <p className="text-display-lg font-display">Carved by hand</p>
            <p className="text-display-md font-display">A temple made for your home</p>
            <p className="text-display-sm font-display">Every curve is cut and polished by master artisans</p>
          </div>
          <div data-reveal className="space-y-5 text-espresso-700">
            <p className="text-lead">
              Lead text sits under headings and introduces a section. It is set in Inter with generous leading so it
              reads easily on both dark and light surfaces.
            </p>
            <p>
              Body text is Inter at 16px with a 1.65 line height. Line length stays under 75 characters wherever the
              layout allows, which keeps long descriptions of materials and carving techniques comfortable to read.
            </p>
            <p className="text-sm text-stone-600">Small text is for captions, form hints and legal lines.</p>
          </div>
        </div>
      </Section>

      <Section tone="dark">
        <SectionHeading
          reveal
          title="Buttons"
          description="Variants are paired to the surface they sit on, so contrast holds without extra overrides."
        />
        <div data-reveal className="mt-14 flex flex-wrap items-center gap-4">
          <Button>Book a visit</Button>
          <Button variant="outline">View collections</Button>
          <Button variant="link">Read our story</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
        </div>
        <div data-reveal className="mt-8 flex flex-wrap items-center gap-4 bg-ivory p-8 text-espresso">
          <Button variant="solid-dark">Book a visit</Button>
          <Button variant="outline-dark">View collections</Button>
        </div>
      </Section>
    </>
  )
}
