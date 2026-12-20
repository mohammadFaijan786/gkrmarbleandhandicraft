import { about } from '@/config/about'
import Eyebrow from '@/components/ui/Eyebrow'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import HoverImageCard from '@/components/ui/HoverImageCard'

export default function CraftGallery() {
  const { gallery } = about
  return (
    <Section tone="paper" spacing="tight">
      <Eyebrow align="center">{gallery.eyebrow}</Eyebrow>
      <SectionHeading tone="light" title={gallery.title} description={gallery.text} align="center" className="mt-5" />
      <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-5">
        {gallery.images.map((img, i) => (
          <li key={img.src} className={i === 4 ? 'col-span-2 md:col-span-1' : undefined}>
            <HoverImageCard
              tone="light"
              image={img.src}
              hoverImage={img.hoverSrc}
              alt={img.alt}
              className="aspect-square w-full rounded-md border border-gold/50"
            />
          </li>
        ))}
      </ul>
    </Section>
  )
}
