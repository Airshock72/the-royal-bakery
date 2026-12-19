import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { stripLocale } from 'src/core/helpers'

/** Scrolls to the hash target, or to the top when the page changes. Switching language keeps the position. */
const useScrollToHash = (): void => {
  const { pathname, hash, key } = useLocation()
  const page = stripLocale(pathname)
  const previousPage = useRef<string | null>(null)

  useEffect(() => {
    const isFirstRender = previousPage.current === null
    const isSamePage = previousPage.current === page
    previousPage.current = page

    if (hash) {
      // Smooth only within a page. On first load ScrollTrigger.refresh() would cancel a running smooth scroll.
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: isSamePage && !isReduced ? 'smooth' : 'auto' })

      if (!isFirstRender) return

      // Web fonts change text height above the target, so align once more when they arrive.
      const initialScroll = window.scrollY
      document.fonts.ready.then(() => {
        if (Math.abs(window.scrollY - initialScroll) < window.innerHeight / 2) {
          document.getElementById(hash.slice(1))?.scrollIntoView()
        }
      })
      return
    }

    if (!isSamePage && !isFirstRender) window.scrollTo(0, 0)
  }, [hash, key, page])
}

export default useScrollToHash
