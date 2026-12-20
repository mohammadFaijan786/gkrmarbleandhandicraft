import { Clock, MapPin, Phone } from 'lucide-react'
import { useEnquiry } from '@/hooks/useEnquiry'
import Button from '@/components/ui/Button'
import HoverImageCard from '@/components/ui/HoverImageCard'

export default function StoreCard({ store }) {
  const { open } = useEnquiry()
  const mapsHref = store.mapsUrl ?? `https://maps.google.com/?q=${encodeURIComponent(`${store.name} ${store.address}`)}`

  return (
    <article className="grid items-center gap-8 border border-gold/30 bg-white p-5 md:grid-cols-2 md:gap-12 md:p-8">
      <HoverImageCard image={store.image} alt={store.name} className="aspect-4/3" />

      <div>
        <p className="font-display text-xl italic text-gold-700">{store.type}</p>
        <h3 className="mt-2 text-display-sm">{store.name}</h3>

        <ul className="mt-6 space-y-3 text-espresso-600">
          <li className="flex gap-3">
            <MapPin className="mt-1 size-4 shrink-0 text-gold-700" strokeWidth={1.5} aria-hidden="true" />
            <span>{store.address}</span>
          </li>
          <li className="flex gap-3">
            <Clock className="mt-1 size-4 shrink-0 text-gold-700" strokeWidth={1.5} aria-hidden="true" />
            <span>{store.hours}</span>
          </li>
          <li className="flex gap-3">
            <Phone className="mt-1 size-4 shrink-0 text-gold-700" strokeWidth={1.5} aria-hidden="true" />
            <a href={`tel:${store.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-gold-700">
              {store.phone}
            </a>
          </li>
        </ul>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button onClick={open}>Schedule a visit</Button>
          <Button href={mapsHref} variant="outline-dark">
            Get directions
          </Button>
        </div>
      </div>
    </article>
  )
}
