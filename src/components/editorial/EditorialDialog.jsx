import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

// Native modal dialog provides focus trapping, Escape and accessible modal semantics.
export default function EditorialDialog({ title, onClose, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    const oldOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = oldOverflow
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [])
  return (
    <dialog ref={ref} aria-label={title} onCancel={(event) => { event.preventDefault(); onClose() }}
      className="fixed inset-0 m-auto max-h-[88dvh] w-[calc(100%_-_2rem)] max-w-4xl overflow-y-auto border border-gold/40 bg-cream p-0 text-espresso shadow-2xl backdrop:bg-espresso-950/75">
      <div className="sticky top-0 z-10 flex justify-end bg-cream/95 px-4 py-3 backdrop-blur-sm">
        <button type="button" autoFocus onClick={onClose} aria-label="Close details" className="grid size-11 place-items-center border border-gold/40 bg-cream transition-colors hover:bg-gold/20"><X className="size-5" /></button>
      </div>
      <div className="animate-rise px-5 pb-8 sm:px-9 sm:pb-10">{children}</div>
    </dialog>
  )
}
