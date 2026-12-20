import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Reset scroll on route change (before paint, so there is no visible jump); honour #hash anchors. */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
      return
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
