import { Link } from 'react-router-dom'
import HoverImageCard from '@/components/ui/HoverImageCard'

export default function ProductCard({ item, to = '/collections' }) {
  return (
    <article>
      <Link to={to} className="block" aria-label={`${item.title}, ${item.size}`}>
        <HoverImageCard image={item.image} hoverImage={item.hoverImage} alt={item.title} className="aspect-4/5" />
        <h3 className="mt-5 font-display text-2xl leading-tight">{item.title}</h3>
        <div className="mt-1 flex items-baseline justify-between gap-4 text-sm">
          <p className="text-espresso-600">{item.size}</p>
          <p className="shrink-0 text-gold-700">{item.price ? `From ${item.price}` : 'Price on request'}</p>
        </div>
      </Link>
    </article>
  )
}
