import { useCallback, useEffect, useMemo, useState } from 'react'
import { EnquiryContext } from '@/context/enquiry-context'
import { enquiryContent } from '@/config/content'
import { markPopupShown, shouldAutoOpenPopup } from '@/lib/enquiry'
import EnquiryModal from './EnquiryModal'

/**
 * Owns the popup. It opens by itself once per browser session after `popupDelayMs`
 * (never again once the visitor has sent an enquiry), and any button can reopen it via useEnquiry().
 */
export default function EnquiryProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [prefill, setPrefill] = useState(null)
  const [session, setSession] = useState(0) // new form state every time the popup opens
  // `open` takes no arguments on purpose, so `onClick={open}` never leaks the click event into state.
  const open = useCallback(() => {
    setPrefill(null)
    setSession((n) => n + 1)
    setIsOpen(true)
  }, [])
  /** Open with values pre-filled, e.g. openWith({ interest: 'Home temple', message: 'Interested in…' }). */
  const openWith = useCallback((data) => {
    setPrefill(data)
    setSession((n) => n + 1)
    setIsOpen(true)
  }, [])
  const close = useCallback(() => setIsOpen(false), [])

  useEffect(() => {
    if (!shouldAutoOpenPopup()) return
    const timer = setTimeout(() => {
      if (document.querySelector('dialog[open]')) return
      markPopupShown()
      setSession((n) => n + 1)
      setIsOpen(true)
    }, enquiryContent.popupDelayMs)
    return () => clearTimeout(timer)
  }, [])

  const value = useMemo(() => ({ isOpen, open, openWith, close }), [isOpen, open, openWith, close])

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryModal isOpen={isOpen} onClose={close} prefill={prefill} session={session} />
    </EnquiryContext.Provider>
  )
}
