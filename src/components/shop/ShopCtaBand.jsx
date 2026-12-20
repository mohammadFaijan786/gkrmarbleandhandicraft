import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import SmartImage from '@/components/ui/SmartImage'

/** Light split CTA band that sits above the footer on shop pages. */
export default function ShopCtaBand() {
  return (
    <section className="relative overflow-hidden border-y border-gold/30 bg-ivory py-10 text-espresso">
      <SmartImage
        src="/images/shop/cta-band.webp"
        alt=""
        className="absolute inset-0 size-full object-cover opacity-30"
      />
      <Container className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-display-sm font-semibold">Ready to Bring Your Vision to Life?</h2>
          <p className="mt-2 max-w-xl text-espresso-700">
            Get in touch with our experts for custom designs and personalized solutions.
          </p>
        </div>
        <Button to="/contact" size="lg">
          Contact Us
        </Button>
      </Container>
    </section>
  )
}
