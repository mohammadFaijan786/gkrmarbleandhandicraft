import { useEffect, useState } from 'react'
import { PRICE_MAX, PRICE_MIN, PRICE_STEP } from '@/config/products'
import { formatPrice } from '@/lib/products'

/**
 * Two-handle slider. The handles can never cross (min stays at least one step below max).
 * The handles run on local state so they stay responsive (URL updates are async and would make a
 * held arrow key stall); the URL is updated once the user pauses for 150ms.
 */
export default function PriceRange({ low, high, onChange }) {
  const [local, setLocal] = useState({ low, high })
  const [pushed, setPushed] = useState({ low, high }) // last values we sent up
  const [seen, setSeen] = useState({ low, high }) // last props we looked at

  // Props moved to something we did not send (e.g. Reset Filters): adopt it. Our own echo is ignored.
  if (seen.low !== low || seen.high !== high) {
    setSeen({ low, high })
    if (low !== pushed.low || high !== pushed.high) {
      setLocal({ low, high })
      setPushed({ low, high })
    }
  }

  useEffect(() => {
    if (local.low === pushed.low && local.high === pushed.high) return
    const t = setTimeout(() => {
      setPushed(local)
      onChange(local.low, local.high)
    }, 150)
    return () => clearTimeout(t)
  }, [local, pushed, onChange])

  const pct = (v) => ((v - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100
  const shared = { min: PRICE_MIN, max: PRICE_MAX, step: PRICE_STEP, className: 'dual-range' }

  return (
    <div>
      <div className="relative h-6">
        <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-gold/25" />
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-gold"
          style={{ left: `${pct(local.low)}%`, right: `${100 - pct(local.high)}%` }}
        />
        <input
          {...shared}
          type="range"
          aria-label="Minimum price"
          value={local.low}
          onChange={(e) => setLocal((c) => ({ ...c, low: Math.min(Number(e.target.value), c.high - PRICE_STEP) }))}
        />
        <input
          {...shared}
          type="range"
          aria-label="Maximum price"
          value={local.high}
          onChange={(e) => setLocal((c) => ({ ...c, high: Math.max(Number(e.target.value), c.low + PRICE_STEP) }))}
        />
      </div>
      <div className="mt-3 flex justify-between text-sm font-medium">
        <span>{formatPrice(local.low)}</span>
        <span>
          {formatPrice(local.high)}
          {local.high >= PRICE_MAX && '+'}
        </span>
      </div>
    </div>
  )
}
