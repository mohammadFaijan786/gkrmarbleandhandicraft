import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { pages, site } from '@/config/site'
import Container from '@/components/ui/Container'
import Logo from './Logo'

const linkClass = 'text-stone-300 transition-colors duration-300 hover:text-gold'

export default function Footer() {
  const { contact } = site

  return (
    <footer className="border-t border-gold/20 bg-bark-900 text-cream">
      <Container className="grid gap-14 py-16 md:grid-cols-12 lg:py-20">
        <div className="md:col-span-5">
          <Logo tone="dark" />
          <p className="mt-6 max-w-sm text-stone">{site.tagline}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="font-display text-xl text-gold-300">Explore</h2>
          <ul className="mt-5 space-y-3">
            {pages.map((p) => (
              <li key={p.key}>
                <Link to={p.path} className={linkClass}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="font-display text-xl text-gold-300">Visit and contact</h2>
          <ul className="mt-5 space-y-4 text-stone-300">
            <li className="flex gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <span>{contact.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 size-4 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className={linkClass}>
                {contact.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-1 size-4 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <a href={`mailto:${contact.email}`} className={linkClass}>
                {contact.email}
              </a>
            </li>
          </ul>
          <p className="mt-5 text-sm text-stone">{contact.hours}</p>

          {site.social.length > 0 && (
            <ul className="mt-6 flex gap-5">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>

      <div className="border-t border-gold/10">
        <Container className="py-6 text-sm text-stone">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </Container>
      </div>
    </footer>
  )
}
