import { Camera, Hammer, Layers, MapPin, MessageCircle, Palette, PencilRuler, Ruler, Settings } from 'lucide-react'

/**
 * Process page content. The five step names and one-line summaries match the Home page (config/content.js).
 * DRAFT COPY: every promise below is inferred from your Home page. Confirm each one is true for GKR before launch
 * (for example "approve the design before carving", "quality inspection", "our team installs it").
 * Images: optimized crops of your own photos in /public/images/process. Replace with real workshop photos when you have them.
 */
export const processPage = {
  hero: {
    eyebrow: 'How it works',
    title: 'From First Conversation to Installation',
    text: 'Five clear steps take your idea from a first conversation to a finished marble temple in your home.',
    cta: 'Start Your Project',
    image: '/images/process/hero.webp',
    imageAlt: 'A finished GKR marble pooja room with a carved mandir',
  },

  timeline: {
    title: 'Our Five-Step Journey',
    description: 'A seamless, personalized path from your idea to a finished temple.',
    note: 'How long each step takes depends on the size, carving detail and finish. Your designer shares a schedule together with your quotation.',
  },

  steps: [
    {
      id: 'discover',
      icon: MessageCircle,
      title: 'Discover',
      summary: 'Understand your space, needs and preferences',
      points: [
        'Share the size and location of your space, photos help',
        'Tell us your style, the deities and your budget range',
        'Talk to a designer by phone or at an experience centre',
      ],
      image: '/images/process/step-1.webp',
      hoverImage: '/images/process/step-1-hover.webp',
      imageAlt: 'A finished marble pooja room with carved mandir and brass lamps',
    },
    {
      id: 'design',
      icon: PencilRuler,
      title: 'Design',
      summary: 'Create a custom design with 3D visualization',
      points: [
        'A custom design drawn for your space',
        'A 3D view, so you see it before it is made',
        'Changes agreed and the design approved before carving begins',
      ],
      image: '/images/process/step-2.webp',
      hoverImage: '/images/process/step-2-hover.webp',
      imageAlt: 'A backlit carved marble wall panel with an arched lattice pattern',
    },
    {
      id: 'handcraft',
      icon: Hammer,
      title: 'Handcraft',
      summary: 'Skilled artisans carve every detail with precision',
      points: [
        'Marble chosen for the colour and grain your design needs',
        'Carved and inlaid by hand, piece by piece',
        'Detailing, inlay and painting done by skilled artisans',
      ],
      image: '/images/process/step-3.webp',
      hoverImage: '/images/process/step-3-hover.webp',
      imageAlt: 'Close-up of hand-carved marble with peacock inlay',
    },
    {
      id: 'assemble',
      icon: Layers,
      title: 'Assemble',
      summary: 'Expert finishing and quality inspection',
      points: [
        'Parts fitted together to check every joint',
        'Final polish and finishing touches',
        'Quality inspection before anything is dispatched',
      ],
      image: '/images/process/step-4.webp',
      hoverImage: '/images/process/step-4-hover.webp',
      imageAlt: 'A finished marble mandir with peacock inlay and carved base',
    },
    {
      id: 'install',
      icon: Settings,
      title: 'Install',
      summary: 'Safe delivery and on-site installation at your location',
      points: [
        'Careful packing for the journey',
        'Pan India delivery to your address',
        'Our team installs it at your home or temple site',
      ],
      image: '/images/process/step-5.webp',
      hoverImage: '/images/process/step-5-hover.webp',
      imageAlt: 'A marble pooja room installed in a home',
    },
  ],

  ready: {
    title: 'Keep These Ready for Your First Call',
    description: 'A few details help your designer suggest the right size and style from the very first conversation.',
    items: [
      {
        icon: Ruler,
        title: 'Space measurements',
        text: 'Width, height and depth of the wall or room where it will go.',
      },
      {
        icon: Camera,
        title: 'Photos of the space',
        text: 'A few clear photos help us suggest the right size and design.',
      },
      { icon: Palette, title: 'Style and deities', text: 'The look you like, and which murtis the temple will hold.' },
      {
        icon: MapPin,
        title: 'Delivery location',
        text: 'Your city and pincode, so we can plan delivery and installation.',
      },
    ],
  },

  faq: {
    title: 'Questions, Answered',
    text: 'Cannot find what you are looking for? Ask our team directly.',
    cta: 'Ask a question',
    items: [
      {
        q: 'Can I get a design made to my own requirements?',
        a: 'Yes. Custom designs are available. Share your space and preferences, and our designer prepares a design for you.',
      },
      {
        q: 'Will I see the design before work starts?',
        a: 'Yes. We create a 3D visualization so you can review the design, and carving begins once you approve it.',
      },
      {
        q: 'How long does a temple take to make?',
        a: 'It depends on the size, the amount of carving and the finish. Your designer shares a schedule together with your quotation.',
      },
      {
        q: 'Do you deliver across India?',
        a: 'Yes, we deliver Pan India. Packing and transport are planned for your location.',
      },
      {
        q: 'Who installs the temple?',
        a: 'Our team installs it at your location, at your home or temple site.',
      },
      {
        q: 'How do I get a price?',
        a: 'Send us an enquiry with your space details. A designer will call you, understand your requirements and prepare a quotation.',
      },
      {
        q: 'Can I see the work in person before deciding?',
        a: 'Yes. Visit one of our experience centres to see the marble, the carving and the finish for yourself.',
      },
    ],
  },
}
