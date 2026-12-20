import { useEffect, useState } from 'react'
import { Check, Gem, Hammer, Link2, Minus, MessageCircle, PencilRuler, Plus, Share2, Truck } from 'lucide-react'
import { commerce, getCategory, productFeatures } from '@/config/products'
import { useEnquiry } from '@/hooks/useEnquiry'
import { discountPercent, formatPrice } from '@/lib/products'
import Button from '@/components/ui/Button'
import Rating from '@/components/ui/Rating'

const featureIcons = [Gem, Hammer, PencilRuler, Truck]
const iconBtn =
  'grid size-9 place-items-center rounded-full border border-gold/40 transition-[background-color,border-color,transform] duration-300 ease-luxe hover:-translate-y-0.5 hover:border-gold hover:bg-gold'

/** Title, price, features, quantity and actions. Key it by product slug so quantity resets between products. */
export default function ProductInfo({ product }) {
  const { openWith } = useEnquiry()
  const [qty, setQty] = useState(1)
  const [copied, setCopied] = useState(false)
  const off = discountPercent(product)
  const url = window.location.href

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  // No checkout exists yet: both buttons start an enquiry with the product, price and quantity filled in.
  const enquire = () =>
    openWith({
      interest: getCategory(product.category)?.interest,
      message: `I am interested in: ${product.name} (${formatPrice(product.price)}), quantity ${qty}.\nProduct link: ${url}`,
    })

  const copyLink = () =>
    navigator.clipboard
      ?.writeText(url)
      .then(() => setCopied(true))
      .catch(() => {})
  const nativeShare = () => navigator.share?.({ title: product.name, url }).catch(() => {})

  return (
    <div>
      <h1 className="text-display-md font-semibold">{product.name}</h1>
      <Rating value={product.rating} count={product.reviews} className="mt-3" />

      <p className="mt-5 flex flex-wrap items-baseline gap-3">
        <span className="font-display text-4xl font-semibold">{formatPrice(product.price)}</span>
        {off > 0 && (
          <>
            <span className="text-espresso-600 line-through">
              <span className="sr-only">Original price </span>
              {formatPrice(product.mrp)}
            </span>
            <span className="bg-gold px-2 py-1 text-xs font-semibold text-espresso-950">{off}% OFF</span>
          </>
        )}
      </p>

      <p className="mt-5 max-w-lg text-espresso-700">{product.short}</p>

      <ul className="mt-6 space-y-3">
        {productFeatures.map((f, i) => {
          const Icon = featureIcons[i]
          return (
            <li key={f} className="flex items-center gap-3 text-sm text-espresso-700">
              <Icon className="size-5 text-gold-700" strokeWidth={1.25} aria-hidden="true" />
              {f}
            </li>
          )
        })}
      </ul>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <div role="group" aria-label="Quantity" className="flex items-center border border-gold/50">
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={qty <= 1}
            onClick={() => setQty((q) => q - 1)}
            className="grid size-11 place-items-center transition-colors hover:bg-gold disabled:opacity-40 disabled:hover:bg-transparent"
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <span aria-live="polite" className="w-10 text-center font-medium">
            {qty}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            disabled={qty >= commerce.maxQuantity}
            onClick={() => setQty((q) => q + 1)}
            className="grid size-11 place-items-center transition-colors hover:bg-gold disabled:opacity-40 disabled:hover:bg-transparent"
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>
        <Button onClick={enquire} size="lg" className="flex-1 sm:flex-none">
          {commerce.labels.primary}
        </Button>
      </div>
      <Button onClick={enquire} variant="outline-dark" size="lg" className="mt-4 w-full">
        {commerce.labels.secondary}
      </Button>

      <div className="mt-6 flex items-center gap-3">
        <span className="text-sm text-espresso-600">Share:</span>
        <button type="button" onClick={copyLink} aria-label="Copy link" className={iconBtn}>
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Link2 className="size-4" aria-hidden="true" />}
        </button>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(`${product.name} ${url}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on WhatsApp"
          className={iconBtn}
        >
          <MessageCircle className="size-4" aria-hidden="true" />
        </a>
        {typeof navigator !== 'undefined' && 'share' in navigator && (
          <button type="button" onClick={nativeShare} aria-label="Share" className={iconBtn}>
            <Share2 className="size-4" aria-hidden="true" />
          </button>
        )}
        <span role="status" className="text-sm text-gold-700">
          {copied && 'Link copied'}
        </span>
      </div>
    </div>
  )
}
