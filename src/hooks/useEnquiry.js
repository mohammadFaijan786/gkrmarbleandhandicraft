import { useContext } from 'react'
import { EnquiryContext } from '@/context/enquiry-context'

/** { isOpen, open, close }: open/close the enquiry popup from anywhere inside MainLayout. */
export function useEnquiry() {
  const ctx = useContext(EnquiryContext)
  if (!ctx) throw new Error('useEnquiry must be used inside <EnquiryProvider>')
  return ctx
}
