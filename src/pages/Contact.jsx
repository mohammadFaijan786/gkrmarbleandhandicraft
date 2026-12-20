import { useRef } from 'react'
import { ArrowRight, CalendarDays, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { getPage, site } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import PageHero from '@/components/ui/PageHero'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import SmartImage from '@/components/ui/SmartImage'
import EnquiryForm from '@/components/enquiry/EnquiryForm'

const { contact } = site
const digits = contact.phone.replace(/[^\d]/g, '')
const realPhone = !/0{8,}$/.test(digits) && digits.length >= 10
const realEmail = contact.email.includes('@') && !contact.email.endsWith('.example')
const realAddress = contact.address && !/to be added/i.test(contact.address)

export default function Contact() {
  usePageMeta(getPage('contact'))
  const root = useRef(null)
  useScrollReveal(root)
  return (
    <div ref={root}>
      <PageHero eyebrow="Get in touch" title="Let’s Create Something Meaningful" text="Tell us about your space, your vision and the details that matter to you. Begin your journey with GKR Marble & Handicraft." image="/images/process/hero.webp" imageAlt="A beautifully carved marble shrine" cta={{ label: 'Send an enquiry', href: '#contact-enquiry' }} />
      <Section id="contact-enquiry" tone="paper" className="scroll-mt-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div data-reveal><SectionHeading eyebrow="Start a conversation" title="Your vision starts here" description="Share your project requirements and preferred designs. Include the dimensions of your space if available." tone="light" /><div className="mt-9 space-y-5">
            <div className="flex gap-4 border-b border-gold/25 pb-5"><MapPin className="mt-1 size-6 shrink-0 text-gold-700" strokeWidth={1.5} /><div><h3 className="text-2xl">Visit our experience centre</h3><p className="mt-2 text-sm text-espresso-600">{realAddress ? contact.address : 'Request the showroom location and a suitable visit time.'}</p><Button to="/experience-centre" variant="outline-dark" size="sm" className="mt-4" icon={ArrowRight}>Explore experience centre</Button></div></div>
            {realPhone && <div className="flex gap-4 border-b border-gold/25 pb-5"><Phone className="mt-1 size-6 shrink-0 text-gold-700" strokeWidth={1.5} /><div><h3 className="text-2xl">Call or WhatsApp</h3><a className="mt-2 block text-gold-700 hover:underline" href={`tel:${digits}`}>{contact.phone}</a><a href={`https://wa.me/${digits}`} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-2 text-sm text-gold-700"><MessageCircle className="size-4" /> WhatsApp us</a></div></div>}
            {realEmail && <div className="flex gap-4 border-b border-gold/25 pb-5"><Mail className="mt-1 size-6 shrink-0 text-gold-700" strokeWidth={1.5} /><div><h3 className="text-2xl">Email us</h3><a href={`mailto:${contact.email}`} className="mt-2 block break-all text-gold-700 hover:underline">{contact.email}</a></div></div>}
            <div className="flex gap-4"><CalendarDays className="mt-1 size-6 shrink-0 text-gold-700" strokeWidth={1.5} /><div><h3 className="text-2xl">Design consultation</h3><p className="mt-2 text-sm text-espresso-600">For home temples, pooja rooms and bespoke stone art.</p></div></div>
          </div></div>
          <div data-reveal className="border border-gold/30 bg-white p-6 sm:p-10"><h2 className="text-display-sm">Tell us about your project</h2><p className="mb-8 mt-3 text-sm text-espresso-600">Fill in your contact details and tell us what you are looking for.</p><EnquiryForm /></div>
        </div>
      </Section>
      <Section tone="light" spacing="tight"><div data-reveal className="grid items-center gap-9 lg:grid-cols-2"><SmartImage src="/images/shop/custom-promo.webp" alt="Intricate marble wall relief" className="aspect-16/9 w-full object-cover" /><div><SectionHeading eyebrow="Before you enquire" title="Explore what is possible" description="Browse our collection or discover our design and installation process before planning your own creation." tone="light" /><div className="mt-6 flex flex-wrap gap-3"><Button to="/collections" icon={ArrowRight}>View collections</Button><Button to="/process" variant="outline-dark">Our process</Button></div></div></div></Section>
    </div>
  )
}
