import { PRICE_MAX, PRICE_MIN } from '@/config/products'

export const PAGE_SIZE = 9

export const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'name', label: 'Name: A to Z' },
]

export const defaultFilters = {
  category: 'all',
  materials: [],
  sizes: [],
  min: PRICE_MIN,
  max: PRICE_MAX,
  sort: 'newest',
  page: 1,
  view: 'grid',
}

export const formatPrice = (n) => `₹${n.toLocaleString('en-IN')}`
export const discountPercent = (p) => (p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0)

const list = (v) => (v ? v.split(',').filter(Boolean) : [])
const num = (params, key, fallback) => {
  const raw = params.get(key)
  if (raw === null || raw === '') return fallback
  const n = Number(raw)
  return Number.isFinite(n) ? n : fallback
}

/** URL search params -> filter object. Anything invalid falls back to a default. */
export function parseFilters(params) {
  let min = Math.max(PRICE_MIN, num(params, 'min', PRICE_MIN))
  let max = Math.min(PRICE_MAX, num(params, 'max', PRICE_MAX))
  if (min > max) [min, max] = [max, min]
  const sort = params.get('sort')
  return {
    category: params.get('category') || 'all',
    materials: list(params.get('material')),
    sizes: list(params.get('size')),
    min,
    max,
    sort: sortOptions.some((o) => o.value === sort) ? sort : 'newest',
    page: Math.max(1, Math.floor(num(params, 'page', 1))),
    view: params.get('view') === 'list' ? 'list' : 'grid',
  }
}

/** Filter object -> URL search params. Defaults are omitted to keep URLs clean. */
export function toParams(f) {
  const p = new URLSearchParams()
  if (f.category !== 'all') p.set('category', f.category)
  if (f.materials.length) p.set('material', f.materials.join(','))
  if (f.sizes.length) p.set('size', f.sizes.join(','))
  if (f.min > PRICE_MIN) p.set('min', String(f.min))
  if (f.max < PRICE_MAX) p.set('max', String(f.max))
  if (f.sort !== 'newest') p.set('sort', f.sort)
  if (f.page > 1) p.set('page', String(f.page))
  if (f.view === 'list') p.set('view', 'list')
  return p
}

const sorters = {
  newest: (a, b) => b.added.localeCompare(a.added),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
  name: (a, b) => a.name.localeCompare(b.name),
}

export function applyFilters(products, f) {
  // Top of the slider means "no upper limit" (the label reads 2,00,000+).
  const upper = f.max >= PRICE_MAX ? Infinity : f.max
  return products
    .filter((p) => f.category === 'all' || p.category === f.category)
    .filter((p) => !f.materials.length || f.materials.includes(p.material))
    .filter((p) => !f.sizes.length || f.sizes.includes(p.size))
    .filter((p) => p.price >= f.min && p.price <= upper)
    .sort(sorters[f.sort])
}
