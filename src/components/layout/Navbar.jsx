import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion'
import { Menu, MessageCircle, Phone, Truck, X } from 'lucide-react'
import { navPages, getPage, site } from '@/config/site'
import { cn } from '@/lib/cn'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import Logo from './Logo'

const contact = getPage('contact')
const phoneDigits = site.contact.phone.replace(/[^\d]/g, '')

const desktopLink = ({ isActive }) =>
  cn(
    'relative py-2 text-[0.9rem] font-medium tracking-wide transition-colors duration-300',
    'after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-gold-600 after:transition-transform after:duration-500 after:ease-luxe',
    isActive
      ? 'text-gold-700 after:scale-x-100'
      : 'text-espresso after:scale-x-0 hover:text-gold-700 hover:after:scale-x-100',
  )

export default function Navbar() {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll + close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Announcement bar: collapses smoothly once the page scrolls */}
        <div
          className={cn(
            'grid bg-bark text-cream transition-[grid-template-rows] duration-500 ease-luxe',
            scrolled || open ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]',
          )}
        >
          <div className="overflow-hidden">
            <Container className="flex items-center justify-between gap-6 py-2 text-[0.72rem] tracking-wide">
              <p className="flex items-center gap-4">
                <span className="hidden items-center gap-2 md:flex">
                  <Truck className="size-4 text-gold-300" strokeWidth={1.5} aria-hidden="true" />
                  Premium Marble Temples &amp; Stone Artworks
                </span>
                <span className="hidden h-3 w-px bg-cream/30 md:block" aria-hidden="true" />
                <span className="flex items-center gap-2 md:hidden">
                  <Truck className="size-4 text-gold-300" strokeWidth={1.5} aria-hidden="true" />
                  Pan India Delivery
                </span>
                <span className="hidden md:inline">Pan India Delivery</span>
                <span className="h-3 w-px bg-cream/30" aria-hidden="true" />
                <span>Custom Design Available</span>
              </p>
              <p className="hidden items-center gap-5 lg:flex">
                <a
                  href={`tel:${phoneDigits}`}
                  className="flex items-center gap-2 transition-colors hover:text-gold-300"
                >
                  <Phone className="size-3.5 text-gold-300" strokeWidth={1.5} aria-hidden="true" />
                  {site.contact.phone}
                </a>
                <a
                  href={`https://wa.me/${phoneDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-gold-300"
                >
                  <MessageCircle className="size-3.5 text-gold-300" strokeWidth={1.5} aria-hidden="true" />
                  WhatsApp
                </a>
              </p>
            </Container>
          </div>
        </div>

        <div
          className={cn(
            'border-b border-gold/20 bg-cream/95 backdrop-blur-md transition-[padding,box-shadow] duration-500 ease-luxe',
            scrolled ? 'py-3 shadow-[0_8px_30px_-18px_rgba(48,37,29,0.35)]' : 'py-4',
          )}
        >
          <Container className="flex items-center justify-between">
            <Logo onClick={close} />

            <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
              {navPages.map((p) => (
                <NavLink key={p.key} to={p.path} className={desktopLink}>
                  {p.label}
                </NavLink>
              ))}
              <Button to={contact.path} size="sm">
                {contact.label}
              </Button>
            </nav>

            <button
              type="button"
              className="-mr-2 p-2 text-espresso lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-7" strokeWidth={1.25} /> : <Menu className="size-7" strokeWidth={1.25} />}
            </button>
          </Container>
        </div>
      </header>

      <LazyMotion features={domAnimation} strict>
        <AnimatePresence>
          {open && (
            <m.nav
              id="mobile-menu"
              aria-label="Mobile"
              className="fixed inset-0 z-40 overflow-y-auto bg-cream pt-24 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Container className="flex flex-col py-10">
                {[...navPages, contact].map((p, i) => (
                  <m.div
                    key={p.key}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * i + 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <NavLink
                      to={p.path}
                      onClick={close}
                      className={({ isActive }) =>
                        cn(
                          'block border-b border-gold/25 py-5 font-display text-display-sm',
                          isActive ? 'text-gold-700' : 'text-espresso',
                        )
                      }
                    >
                      {p.label}
                    </NavLink>
                  </m.div>
                ))}
              </Container>
            </m.nav>
          )}
        </AnimatePresence>
      </LazyMotion>
    </>
  )
}
