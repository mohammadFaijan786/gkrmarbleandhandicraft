import { useEffect, useId, useRef } from 'react'
import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion'
import { X } from 'lucide-react'
import { enquiryContent } from '@/config/content'
import SmartImage from '@/components/ui/SmartImage'
import EnquiryForm from './EnquiryForm'

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]):not([tabindex="-1"]),select,textarea,[tabindex]:not([tabindex="-1"])'

export default function EnquiryModal({ isOpen, onClose, prefill, session }) {
  const titleId = useId()
  const dialogRef = useRef(null)

  // Scroll lock, Escape, focus trap, and return focus to whatever opened the dialog.
  useEffect(() => {
    if (!isOpen) return
    const opener = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab' || !dialogRef.current) return
      const items = [...dialogRef.current.querySelectorAll(FOCUSABLE)]
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [isOpen, onClose])

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence>
        {isOpen && (
          <m.div
            className="fixed inset-0 z-60 grid place-items-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="absolute inset-0 bg-espresso-950/80 backdrop-blur-sm"
              onClick={onClose}
              aria-hidden="true"
            />

            <m.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              tabIndex={-1}
              className="relative grid max-h-[92svh] w-full max-w-4xl overflow-y-auto border border-gold/30 bg-cream text-espresso focus:outline-none md:grid-cols-5"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative hidden md:col-span-2 md:block">
                <SmartImage src={enquiryContent.image} alt="" className="absolute inset-0 size-full object-cover" />
                <div className="absolute inset-0 border-[0.75rem] border-cream" aria-hidden="true" />
              </div>

              <div className="p-6 sm:p-10 md:col-span-3">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close enquiry form"
                  className="absolute right-3 top-3 p-2 text-espresso-600 transition-colors hover:text-gold-700"
                >
                  <X className="size-6" strokeWidth={1.25} />
                </button>
                <h2 id={titleId} className="pr-8 text-display-sm">
                  {enquiryContent.title}
                </h2>
                <p className="mt-3 mb-8 text-espresso-600">{enquiryContent.description}</p>
                <EnquiryForm key={session} onClose={onClose} prefill={prefill} />
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  )
}
