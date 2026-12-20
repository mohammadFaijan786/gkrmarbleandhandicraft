import { useEnquiry } from '@/hooks/useEnquiry'
import Button from '@/components/ui/Button'
import SmartImage from '@/components/ui/SmartImage'

export default function CustomDesignPromo() {
  const { open } = useEnquiry()
  return (
    <div className="group overflow-hidden border border-gold/30 bg-ivory text-center">
      <div className="overflow-hidden">
        <SmartImage
          src="/images/shop/custom-promo.webp"
          alt=""
          className="aspect-16/10 w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <h2 className="font-display text-2xl font-semibold">Custom Designs</h2>
        <p className="font-display text-xl font-semibold">Made Just for You</p>
        <p className="mt-3 text-sm text-espresso-600">Bring your vision to life with our expert craftsmanship.</p>
        <Button size="sm" onClick={open} className="mt-5">
          Get a Quote
        </Button>
      </div>
    </div>
  )
}
