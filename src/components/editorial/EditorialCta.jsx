import { ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import Section from '@/components/ui/Section'
import SmartImage from '@/components/ui/SmartImage'
import { useEnquiry } from '@/hooks/useEnquiry'

export default function EditorialCta({ title, text, image = '/images/shop/cta-band.webp' }) {
  const { open } = useEnquiry()
  return (
    <Section tone="dark" spacing="tight" className="relative isolate overflow-hidden">
      <SmartImage src={image} alt="" className="absolute inset-0 -z-20 size-full object-cover opacity-25" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-espresso via-espresso/85 to-espresso/40" />
      <div data-reveal className="flex flex-col items-start justify-between gap-7 py-8 md:flex-row md:items-center md:py-12">
        <div className="max-w-2xl"><h2 className="text-display-md">{title}</h2><p className="mt-4 text-lead text-stone-300">{text}</p></div>
        <Button onClick={open} icon={ArrowRight}>Talk to an expert</Button>
      </div>
    </Section>
  )
}
