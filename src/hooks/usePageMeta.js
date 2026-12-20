import { useEffect } from 'react'
import { site } from '@/config/site'

/** Sets document title and meta description per page. Replace with react-helmet-async only if SSR is ever needed. */
export function usePageMeta({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : site.name
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])
}
