import { Eye, Gem, Landmark, PencilRuler, ShieldCheck, Star, Target, Truck, Users } from 'lucide-react'

/**
 * About page copy and image slots. Images go in /public/images/about/ (missing files show a placeholder).
 * TODO: confirm the stats below are accurate before launch. They come from the design mockup.
 */
export const about = {
  hero: {
    eyebrow: 'About us',
    title: 'Crafting Timeless Spiritual Spaces',
    text: 'At GKR Marble and Handicraft, we believe in creating more than just structures. We craft divine experiences with the timeless beauty of marble.',
    cta: 'Explore Our Journey',
    image: '/images/about/IMG_9719.webp',
    imageAlt: 'A hand-carved white marble temple at golden hour',
  },
  story: {
    eyebrow: 'Our story',
    title: 'A Journey of Devotion and Craftsmanship',
    text: 'GKR Marble and Handicraft was founded with a simple vision: to bring the divine closer to people through exquisite marble craftsmanship. With years of experience, skilled artisans and a passion for perfection, we have become a trusted name in marble temple and stone art.',
    cta: 'Our Journey',
    image: '/images/about/IMG_9790.webp',
    hoverImage: '/images/about/story-artisan-hover.jpg',
    imageAlt: 'An artisan carving a floral pattern into marble with a hammer and chisel',
    stats: [
      { icon: Landmark, value: '15+', label: 'Years of Excellence' },
      { icon: Gem, value: '1000+', label: 'Happy Customers' },
      { icon: Star, value: 'Pan India', label: 'Delivery' },
    ],
  },
  team: {
    eyebrow: 'Who we are',
    title: 'A Team of Skilled Artisans',
    text: 'We are a dedicated team of artisans, designers and creators who take pride in every detail, from intricate carvings to flawless finishes.',
    image: '/images/about/IMG_9829.webp',
    hoverImage: '/images/about/IMG_9932.webp',
    imageAlt: 'The carved marble interior of a finished temple hall',
    points: [
      { icon: Users, label: 'Expert Artisans' },
      { icon: Gem, label: 'Premium Quality Marble' },
      { icon: PencilRuler, label: 'Custom Design Solutions' },
      { icon: ShieldCheck, label: 'Trusted Brand' },
    ],
  },
  mission: {
    eyebrow: 'Our mission & vision',
    image: '/images/about/IMG_9832.webp',
    hoverImage: '/images/about/IMG_9829.webp',
    imageAlt: 'A white and gold marble Ganesha murti surrounded by flowers',
    items: [
      {
        icon: Target,
        title: 'Our Mission',
        text: 'To create divine and artistic marble masterpieces that inspire devotion, peace and beauty.',
      },
      {
        icon: Eye,
        title: 'Our Vision',
        text: 'To be India’s most admired brand for marble temples and stone art, known for quality and trust.',
      },
    ],
    valuesTitle: 'Our Values',
    values: ['Quality Craftsmanship', 'Spiritual Excellence', 'Customer Satisfaction', 'Timeless Elegance'],
  },
  why: {
    eyebrow: 'Why choose us',
    title: 'Experience the Difference',
    items: [
      { icon: Gem, title: 'Premium Marble Quality', text: 'Only the finest marble.' },
      { icon: PencilRuler, title: 'Custom Designs', text: 'As per your vision.' },
      { icon: Users, title: 'Skilled Artisans', text: 'Years of expertise.' },
      { icon: Truck, title: 'Pan India Delivery', text: 'Safe and timely delivery.' },
    ],
  },
  gallery: {
    eyebrow: 'Our craftsmanship',
    title: 'Timeless Art in Every Detail',
    text: 'From intricate carvings to majestic temples, our craftsmanship speaks of devotion and dedication.',
    images: [
      {
        src: '/images/about/gallery-1.jpg',
        hoverSrc: '/images/about/gallery-1-hover.jpg',
        alt: 'Close-up of a carved marble flower',
      },
      {
        src: '/images/about/gallery-2.jpg',
        hoverSrc: '/images/about/gallery-2-hover.jpg',
        alt: 'A marble temple with domes against the sky',
      },
      {
        src: '/images/about/gallery-3.jpg',
        hoverSrc: '/images/about/gallery-3-hover.jpg',
        alt: 'Carved marble pillars',
      },
      {
        src: '/images/about/gallery-4.jpg',
        hoverSrc: '/images/about/gallery-4-hover.jpg',
        alt: 'A marble Ganesha in a garden',
      },
      {
        src: '/images/about/gallery-5.jpg',
        hoverSrc: '/images/about/gallery-5-hover.jpg',
        alt: 'A marble jali lattice screen',
      },
    ],
  },
  cta: {
    title: 'Ready to Bring Your Vision to Life?',
    text: 'Let’s create a divine space together with our expert craftsmanship.',
    button: 'Design Your Dream Temple',
    image: '/images/about/IMG_9790.webp',
  },
}
