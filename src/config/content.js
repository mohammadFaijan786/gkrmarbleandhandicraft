/**
 * Card + store content. Images live in /public/images and are referenced by URL.
 * A missing image never breaks the layout: SmartImage shows a placeholder until the file exists.
 *
 * TODO: every `price: null` means "Price on request". Put real GKR prices as strings, e.g. '₹12L'.
 * TODO: replace the two placeholder stores with real GKR locations.
 */

export const poojaRooms = [
  {
    id: 'small',
    title: 'Small pooja rooms',
    size: 'Up to 50 sq ft',
    price: null,
    image: '/images/IMG_9719.webp',
    hoverImage: '/images/pooja-small-hover.jpg',
  },
  {
    id: 'medium',
    title: 'Medium pooja rooms',
    size: 'Up to 80 sq ft',
    price: null,
    image: '/images/IMG_9790.webp',
    hoverImage: '/images/pooja-medium-hover.jpg',
  },
  {
    id: 'large',
    title: 'Large pooja rooms',
    size: 'Up to 120 sq ft',
    price: null,
    image: '/images/IMG_9829.webp',
    hoverImage: '/images/IMG_9829.webp',
  },
  {
    id: 'grand',
    title: 'Grand pooja rooms',
    size: 'Up to 150 sq ft',
    price: null,
    image: '/images/IMG_9829.webp',
    hoverImage: '/images/IMG_9829.webp',
  },
]

export const homeTemples = [
  {
    id: 'w3',
    title: '3 ft wide temples',
    size: 'Compact, apartment friendly',
    price: null,
    image: '/images/IMG_9931.webp',
    hoverImage: '/images/temple-3ft-hover.jpg',
  },
  {
    id: 'w4',
    title: '4 ft wide temples',
    size: 'Everyday home worship',
    price: null,
    image: '/images/temple-4ft.jpg',
    hoverImage: '/images/temple-4ft-hover.jpg',
  },
  {
    id: 'w5',
    title: '5 ft wide temples',
    size: 'Detailed carving, more presence',
    price: null,
    image: '/images/temple-5ft.jpg',
    hoverImage: '/images/temple-5ft-hover.jpg',
  },
  {
    id: 'w6',
    title: '6 ft wide and beyond',
    size: 'Grand and fully custom',
    price: null,
    image: '/images/temple-6ft.jpg',
    hoverImage: '/images/temple-6ft-hover.jpg',
  },
]

export const stores = [
  {
    id: 'store-1',
    city: 'City one', // TODO
    type: 'Flagship experience centre',
    name: 'GKR Marble & Handicraft, City one', // TODO
    address: 'Full showroom address to be added', // TODO
    hours: 'Monday to Sunday, 10:00 AM to 7:00 PM', // TODO
    phone: '+91 00000 00000', // TODO
    mapsUrl: null, // optional exact Google Maps link; otherwise built from name + address
    image: '/images/store-1.jpg',
  },
  {
    id: 'store-2',
    city: 'City two', // TODO
    type: 'Experience centre',
    name: 'GKR Marble & Handicraft, City two', // TODO
    address: 'Full showroom address to be added', // TODO
    hours: 'Monday to Sunday, 10:00 AM to 7:00 PM', // TODO
    phone: '+91 00000 00000', // TODO
    mapsUrl: null,
    image: '/images/store-2.jpg',
  },
]

export const enquiryContent = {
  title: 'Plan your temple with a GKR design expert',
  description: 'Tell us about your space. A designer will call you to talk through sizes, marble and carving.',
  image: '/images/IMG_9931.webp',
  popupDelayMs: 6000,
  interests: ['Pooja room', 'Home temple', 'Communal temple', 'Jain temple', 'Murti or handicraft', 'Something else'],
}

/* ------------------------------------------------------------------
   Home page sections (hero, creations, projects, process, CTA).
   Swap images here; layout and animations pick them up automatically.
------------------------------------------------------------------- */

export const homeHero = {
  eyebrow: 'Marble Temples & Stone Art',
  title: 'Crafting Sacred Spaces in Stone',
  description:
    'Exquisite Marble Temples, Jain Temples, Murtis and Custom Stone Creations for Homes, Temples and Spiritual Spaces.',
  image: '/images/IMG_9931.webp',
  trust: [
    { id: 'gem', label: 'Premium', sub: 'Marble & Stone' },
    { id: 'tools', label: 'Custom', sub: 'Designs' },
    { id: 'truck', label: 'Pan India', sub: 'Delivery' },
  ],
}

export const creations = [
  {
    id: 'home-mandirs',
    title: 'Home Mandirs',
    description: 'Elegant home temples for modern & traditional interiors',
    image: '/images/IMG_9790.webp',
    to: '/collections',
  },
  {
    id: 'jain-temples',
    title: 'Jain Temples',
    description: 'Magnificent marble Jain temples with intricate craftsmanship',
    image: '/images/IMG_9932.webp',
    to: '/collections',
  },
  {
    id: 'marble-murtis',
    title: 'Marble Murtis',
    description: 'Finely carved murtis in premium marble and stone',
    image: '/images/IMG_9719.webp',
    to: '/collections',
  },
  {
    id: 'stone-decor',
    title: 'Stone Decor',
    description: 'Jali, panels, columns and decorative stone works for timeless spaces',
    image: '/images/IMG_9832.webp',
    to: '/collections',
  },
]

export const featuredProjects = [
  { id: 'fp-1', image: '/images/IMG_9931.webp', alt: 'Marble pooja room with carved arch' },
  { id: 'fp-2', image: '/images/IMG_9932.webp', alt: 'Marble temple with painted detailing' },
  { id: 'fp-3', image: '/images/IMG_9829.webp', alt: 'Pooja mandir with inlay work and brass bells' },
  { id: 'fp-4', image: '/images/IMG_9832.webp', alt: 'Backlit carved marble wall panel' },
]

export const processSteps = [
  { id: 'discover', title: 'Discover', description: 'Understand your space, needs and preferences' },
  { id: 'design', title: 'Design', description: 'Create a custom design with 3D visualization' },
  { id: 'handcraft', title: 'Handcraft', description: 'Skilled artisans carve every detail with precision' },
  { id: 'assemble', title: 'Assemble', description: 'Expert finishing and quality inspection' },
  { id: 'install', title: 'Install', description: 'Safe delivery and on-site installation at your location' },
]

export const homeCta = {
  title: 'Need a Custom Temple Design?',
  description: 'Share your requirements and get a personalized design & quote from our experts.',
  button: 'Enquire Now',
  image: '/images/IMG_9832.webp',
}
