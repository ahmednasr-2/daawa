import { useEffect } from 'react'
import { useLocation } from 'react-router'

/**
 * A new route starts at the top; an in-page anchor is left alone so the
 * landing page's own navigation still works.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
