import { ArrowRight } from 'lucide-react'
import { about } from '@/config/about'
import { useEnquiry } from '@/hooks/useEnquiry'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import SmartImage from '@/components/ui/SmartImage'

export default function AboutCta() {
  const { cta } = about
  const { open } = useEnquiry()
  return (
    <section className="relative overflow-hidden bg-espresso-950 py-20 text-center text-ivory">
      <SmartImage src={cta.image} alt="" className="absolute inset-0 size-full object-cover opacity-40" />
      <div aria-hidden="true" className="absolute inset-0 bg-espresso-950/60" />
      <Container className="relative">
        <h2 className="text-display-md">{cta.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lead text-stone-300">{cta.text}</p>
        <Button onClick={open} icon={ArrowRight} size="lg" className="mt-8">
          {cta.button}
        </Button>
      </Container>
    </section>
  )
}
