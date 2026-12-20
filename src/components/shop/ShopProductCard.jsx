import { Link } from 'react-router-dom'
import { ArrowRight, Heart } from 'lucide-react'
import { discountPercent, formatPrice } from '@/lib/products'
import { cn } from '@/lib/cn'
import Button from '@/components/ui/Button'
import HoverImageCard from '@/components/ui/HoverImageCard'
import Rating from '@/components/ui/Rating'

/**
 * Listing card. The outer element is a `group`, so hovering ANYWHERE on the card triggers the image reveal
 * (HoverImageCard reacts to any `group` ancestor), plus a lift and a gold border.
 */
export default function ShopProductCard({ product, view = 'grid', wished = false, onToggleWish }) {
  const to = `/collections/${product.slug}`
  const off = discountPercent(product)
  const list = view === 'list'

  return (
    <article
      className={cn(
        'group relative flex border border-gold/25 bg-ivory transition-[transform,box-shadow,border-color] duration-500 ease-luxe',
        'hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-xl hover:shadow-espresso/10',
        list ? 'flex-col sm:flex-row' : 'h-full flex-col',
      )}
    >
      <div className={cn('relative', list && 'sm:w-72 sm:shrink-0 lg:w-80')}>
        <Link to={to} tabIndex={-1} aria-hidden="true" className="block">
          <HoverImageCard
            tone="light"
            frame="border-ivory"
            image={product.images[0]}
            hoverImage={product.images[1]}
            alt=""
            className={cn('w-full', list ? 'aspect-4/5 sm:h-full sm:aspect-auto' : 'aspect-4/5')}
          />
        </Link>
        <button
          type="button"
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          onClick={() => onToggleWish(product.id)}
          className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-ivory-100/90 text-espresso shadow-sm transition-colors duration-300 hover:bg-gold hover:text-espresso-950"
        >
          <Heart
            className={cn('size-4', wished && 'animate-pop fill-gold-700 text-gold-700')}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>
        {off > 0 && (
          <span className="absolute top-3 left-3 bg-gold px-2 py-1 text-xs font-semibold text-espresso-950">
            {off}% OFF
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-display text-xl font-semibold leading-tight">
          <Link to={to} className="transition-colors hover:text-gold-700">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-espresso-600">{product.tagline}</p>
        {list && <p className="mt-3 hidden text-sm text-espresso-700 sm:block">{product.short}</p>}
        <Rating value={product.rating} count={product.reviews} className="mt-3" />

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <p className="flex items-baseline gap-2">
            <span className="font-semibold">{formatPrice(product.price)}</span>
            {product.mrp > product.price && (
              <span className="text-sm text-espresso-600 line-through">
                <span className="sr-only">Original price </span>
                {formatPrice(product.mrp)}
              </span>
            )}
          </p>
          <Button
            to={to}
            variant="outline-dark"
            size="sm"
            icon={ArrowRight}
            aria-label={`View details of ${product.name}`}
          >
            View Details
          </Button>
        </div>
      </div>
    </article>
  )
}
