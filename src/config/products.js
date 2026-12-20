import { Flower2, Gem, Grid3x3, LayoutGrid, Landmark, Sparkles } from 'lucide-react'

/**
 * Product catalogue. ALL DATA BELOW IS PLACEHOLDER taken from the design mockup.
 * TODO before launch:
 *  - Replace prices, MRPs, descriptions and specs with real GKR data.
 *  - `rating` / `reviews` are MOCKUP NUMBERS, not real reviews. Replace with real data or set
 *    commerce.showRatings = false. Showing invented ratings can breach Indian consumer-protection rules.
 * Images: for now every product reuses your own photos (optimized copies in /public/images/shop).
 * When you have real per-product photos, add /public/images/products/<slug>-1.jpg to -5.jpg
 * (1 = card image, 2 = card hover image) and set USE_PLACEHOLDER_PHOTOS = false below.
 */

export const commerce = {
  showRatings: true,
  // Checkout does not exist yet: both buttons open the enquiry popup with the product pre-filled.
  labels: { primary: 'Add to Cart', secondary: 'Buy Now' },
  maxQuantity: 10,
}

export const PRICE_MIN = 10000
export const PRICE_MAX = 200000
export const PRICE_STEP = 5000

export const categories = [
  { id: 'all', label: 'All Collections', icon: LayoutGrid },
  { id: 'marble-temples', label: 'Marble Temples', icon: Landmark, interest: 'Home temple' },
  { id: 'mandir-designs', label: 'Mandir Designs', icon: Flower2, interest: 'Pooja room' },
  { id: 'stone-decor', label: 'Stone Decor', icon: Sparkles, interest: 'Murti or handicraft' },
  { id: 'wall-panels', label: 'Wall Panels', icon: Grid3x3, interest: 'Murti or handicraft' },
  { id: 'other-creations', label: 'Other Creations', icon: Gem, interest: 'Something else' },
]

export const materials = ['Premium Marble', 'White Marble', 'Beige Marble', 'Other Stones']

export const sizes = [
  { id: 'small', label: 'Small (Up to 4 ft)' },
  { id: 'medium', label: 'Medium (4-6 ft)' },
  { id: 'large', label: 'Large (6+ ft)' },
]

export const productFeatures = [
  'Premium Quality Marble',
  'Intricate Craftsmanship',
  'Customizable Design',
  'Pan India Delivery',
]

const highlights = [
  '100% Pure Marble',
  'Detailed Handcrafted Work',
  'Long-Lasting & Durable',
  'Ideal for Home & Office',
]
const USE_PLACEHOLDER_PHOTOS = true
const PLACEHOLDER_PHOTOS = [1, 2, 3, 4, 5, 6].map((n) => `/images/shop/photo-${n}.webp`)
// Which of the 6 placeholder photos leads each product (the rest follow, so the hover image differs).
const leadPhoto = {
  'premium-marble-temple': 1,
  'royal-marble-temple': 2,
  'designer-mandir': 3,
  'stone-wall-panel': 4,
  'luxury-marble-temple': 6,
  'modern-mandir': 5,
  'stone-decor-panel': 4,
  'elegant-temple': 2,
  'marble-mandir': 3,
  'classic-jain-mandir': 1,
  'carved-jali-panel': 4,
  'marble-ganesh-murti': 6,
}
const imgs = (slug) =>
  USE_PLACEHOLDER_PHOTOS
    ? Array.from(
        { length: 5 },
        (_, i) => PLACEHOLDER_PHOTOS[((leadPhoto[slug] ?? 1) - 1 + i) % PLACEHOLDER_PHOTOS.length],
      )
    : [1, 2, 3, 4, 5].map((n) => `/images/products/${slug}-${n}.jpg`)

const make = (slug, name, tagline, category, material, size, price, mrp, rating, reviews, added) => ({
  id: slug,
  slug,
  name,
  tagline,
  category,
  material,
  size,
  price,
  mrp,
  rating,
  reviews,
  added,
  images: imgs(slug),
  short: `A beautifully crafted ${name.toLowerCase()}, designed to bring peace, positivity and elegance to your space.`,
  long: `This ${name} is a blend of tradition and elegance. Made from ${material.toLowerCase()}, it features intricate carvings and a serene design that enhances the spiritual ambiance of any space.`,
  highlights,
  specs: [
    ['Material', material],
    ['Size class', sizes.find((s) => s.id === size).label],
    ['Dimensions', 'Shared with your quotation'],
    ['Finish', 'Hand carved and polished'],
    ['Customisation', 'Available'],
    ['Delivery', 'Pan India'],
  ],
})

// Newest first by `added`. Prices and ratings are mockup placeholders (see top of file).
export const products = [
  make(
    'premium-marble-temple',
    'Premium Marble Temple',
    'Elegant design for your home',
    'marble-temples',
    'Premium Marble',
    'medium',
    85000,
    110000,
    4.9,
    134,
    '2026-11-01',
  ),
  make(
    'royal-marble-temple',
    'Royal Marble Temple',
    'Traditional & grand design',
    'marble-temples',
    'White Marble',
    'large',
    125000,
    168000,
    4.8,
    89,
    '2026-10-20',
  ),
  make(
    'designer-mandir',
    'Designer Mandir',
    'Compact & elegant',
    'mandir-designs',
    'Beige Marble',
    'small',
    65000,
    85000,
    4.8,
    76,
    '2026-10-12',
  ),
  make(
    'stone-wall-panel',
    'Stone Wall Panel',
    'Artistic stone carving',
    'wall-panels',
    'Other Stones',
    'medium',
    25000,
    35000,
    4.7,
    62,
    '2026-10-05',
  ),
  make(
    'luxury-marble-temple',
    'Luxury Marble Temple',
    'Royal look for your space',
    'marble-temples',
    'Premium Marble',
    'large',
    175000,
    220000,
    4.9,
    120,
    '2026-09-28',
  ),
  make(
    'modern-mandir',
    'Modern Mandir',
    'Contemporary design',
    'mandir-designs',
    'White Marble',
    'medium',
    75000,
    95000,
    4.8,
    93,
    '2026-09-15',
  ),
  make(
    'stone-decor-panel',
    'Stone Decor Panel',
    'Premium stone art',
    'stone-decor',
    'Other Stones',
    'small',
    30000,
    40000,
    4.8,
    70,
    '2026-09-02',
  ),
  make(
    'elegant-temple',
    'Elegant Temple',
    'Perfect for your home',
    'marble-temples',
    'Premium Marble',
    'medium',
    95000,
    120000,
    4.9,
    63,
    '2026-08-20',
  ),
  make(
    'marble-mandir',
    'Marble Mandir',
    'Pure marble craft',
    'mandir-designs',
    'White Marble',
    'small',
    70000,
    90000,
    4.8,
    67,
    '2026-08-08',
  ),
  make(
    'classic-jain-mandir',
    'Classic Jain Mandir',
    'Serene and timeless',
    'mandir-designs',
    'Premium Marble',
    'large',
    145000,
    180000,
    4.7,
    41,
    '2026-07-25',
  ),
  make(
    'carved-jali-panel',
    'Carved Jali Wall Panel',
    'Lattice work in stone',
    'wall-panels',
    'Other Stones',
    'medium',
    40000,
    52000,
    4.7,
    38,
    '2026-07-10',
  ),
  make(
    'marble-ganesh-murti',
    'Marble Ganesh Murti',
    'Hand-finished devotion',
    'other-creations',
    'White Marble',
    'small',
    18000,
    24000,
    4.8,
    55,
    '2026-06-30',
  ),
]

export const getProduct = (slug) => products.find((p) => p.slug === slug)
export const getCategory = (id) => categories.find((c) => c.id === id)

/** Same-category items first, then the rest, newest first. Never includes the product itself. */
export const getRelated = (product, count = 4) =>
  products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, count)
