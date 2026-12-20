import { Star } from 'lucide-react'
import { commerce } from '@/config/products'
import { cn } from '@/lib/cn'

/** Star rating line. Renders nothing when commerce.showRatings is false (use this until ratings are real). */
export default function Rating({ value, count, className }) {
  if (!commerce.showRatings) return null
  return (
    <p className={cn('flex items-center gap-2 text-sm', className)}>
      <span className="sr-only">{`Rated ${value} out of 5 from ${count} reviews`}</span>
      <span aria-hidden="true" className="flex text-gold-600">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star
            key={i}
            className={cn('size-4', i < Math.round(value) ? 'fill-current' : 'opacity-30')}
            strokeWidth={1.5}
          />
        ))}
      </span>
      <span aria-hidden="true" className="font-medium">
        {value.toFixed(1)}
      </span>
      <span aria-hidden="true" className="text-xs text-espresso-600">
        ({count} reviews)
      </span>
    </p>
  )
}
