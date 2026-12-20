import { useId, useRef } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { X } from 'lucide-react'
import { useDialogBehavior } from '@/hooks/useDialogBehavior'
import Button from '@/components/ui/Button'

/** Mobile filters: slides in from the left. Same behaviour as the enquiry popup (focus trap, Esc, scroll lock). */
export default function FilterDrawer({ isOpen, onClose, resultCount, children }) {
  const ref = useRef(null)
  const titleId = useId()
  useDialogBehavior(isOpen, onClose, ref)

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          className="fixed inset-0 z-60 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="absolute inset-0 bg-espresso-950/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <m.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className="absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col bg-ivory-100 text-espresso focus:outline-none"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-gold/30 px-5 py-4">
              <h2 id={titleId} className="font-display text-2xl font-semibold">
                Filters
              </h2>
              <button type="button" onClick={onClose} aria-label="Close filters" className="p-2">
                <X className="size-6" strokeWidth={1.25} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{children}</div>
            <div className="border-t border-gold/30 p-5">
              <Button className="w-full" onClick={onClose}>
                Show {resultCount} {resultCount === 1 ? 'product' : 'products'}
              </Button>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
