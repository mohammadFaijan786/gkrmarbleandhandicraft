import Button from '@/components/ui/Button'
import SmartImage from '@/components/ui/SmartImage'

export default function ExploreBanner() {
  return (
    <div data-reveal className="relative overflow-hidden border border-gold/30 bg-ivory px-6 py-12 text-center">
      <SmartImage
        src="/images/shop/explore-banner.webp"
        alt=""
        className="absolute inset-0 size-full object-cover opacity-30"
      />
      <div className="relative">
        <h2 className="font-display text-display-sm font-semibold">Explore More Collections</h2>
        <p className="mx-auto mt-3 max-w-md text-espresso-700">
          Discover our complete range of marble and stone creations.
        </p>
        <Button to="/collections" size="lg" className="mt-6">
          View All Collections
        </Button>
      </div>
    </div>
  )
}
