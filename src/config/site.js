/**
 * Central site config. Every placeholder marked TODO must be replaced with real GKR details
 * before launch.
 */
export const site = {
  name: 'GKR Marble & Handicraft',
  shortName: 'GKR',
  descriptor: 'Marble & Handicraft',
  tagline: 'Temples and stone art, carved by hand in marble.',
  contact: {
    phone: '+91 00000 00000', // TODO: real number
    email: 'hello@gkrmarble.example', // TODO: real email
    address: 'Showroom address to be added', // TODO: real address
    hours: 'Monday to Sunday, 10:00 AM to 7:00 PM', // TODO: confirm
  },
  social: [], // [{ label: 'Instagram', href: '...' }] — renders in footer when filled
}

/**
 * The eight pages. `showInNav: false` keeps a page routable but out of the main menu
 * (Home lives on the logo; Contact is the navbar CTA).
 */
export const pages = [
  {
    key: 'home',
    path: '/',
    label: 'Home',
    title: 'Marble temples and stone art',
    description: 'Hand-carved marble temples, pooja rooms and stone art by GKR Marble and Handicraft.',
    showInNav: false,
  },
  {
    key: 'about',
    path: '/about',
    label: 'About',
    title: 'About us',
    description: 'The story, artisans and values behind GKR Marble and Handicraft.',
    showInNav: true,
  },
  {
    key: 'collections',
    path: '/collections',
    label: 'Collections',
    title: 'Collections',
    description: 'Marble temples, pooja rooms, murtis and handicraft by GKR.',
    showInNav: true,
    showEnquirySection: false, // shop pages end with their own CTA band; delete this line to show the form
  },
  {
    key: 'projects',
    path: '/projects',
    label: 'Projects',
    title: 'Projects',
    description: 'Marble temple and stone art projects completed by GKR.',
    showInNav: true,
  },
  {
    key: 'process',
    path: '/process',
    label: 'Process',
    title: 'How it works',
    description: 'From first conversation to installation: how a GKR temple is made.',
    showInNav: true,
  },
  {
    key: 'experience-centre',
    path: '/experience-centre',
    label: 'Experience Centre',
    title: 'Experience Centre',
    description: 'Visit the GKR showroom and see our marble work in person.',
    showInNav: true,
  },
  {
    key: 'journal',
    path: '/journal',
    label: 'Journal',
    title: 'Journal',
    description: 'Guides and articles on marble temples, pooja rooms and stone care.',
    showInNav: true,
  },
  {
    key: 'contact',
    path: '/contact',
    label: 'Contact',
    title: 'Contact us',
    description: 'Talk to GKR about your marble temple or stone art project.',
    showInNav: false,
    showEnquirySection: false,
  },
]

export const navPages = pages.filter((p) => p.showInNav)
export const getPage = (key) => pages.find((p) => p.key === key)

/** Resolve a URL to its page config. `/collections/some-product` resolves to the `/collections` page. */
export const getPageByPath = (pathname) => {
  const clean = pathname.replace(/\/+$/, '') || '/'
  const exact = pages.find((p) => p.path === clean)
  if (exact) return exact
  return pages
    .filter((p) => p.path !== '/' && clean.startsWith(`${p.path}/`))
    .sort((a, b) => b.path.length - a.path.length)[0]
}
