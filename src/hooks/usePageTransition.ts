import { type RefObject, useEffect, useRef, useState } from 'react'
import { type Location, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { INTRO_DURATION, scheduleEnter } from 'src/core/motion/pageEnter.ts'

// The curtain runs before any page has loaded useGsap, which registers the rest.
gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin)

const PANELS = '.page-curtain-back, .page-curtain-front'
const CLOSED_PAUSE = 0.2

interface UsePageTransition {
  /** The location to render. It stays on the old page until the curtain has closed. */
  location: Location
  curtainRef: RefObject<HTMLDivElement | null>
}

const usePageTransition = (): UsePageTransition => {
  const location = useLocation()
  const [shown, setShown] = useState(location)
  const curtainRef = useRef<HTMLDivElement>(null)
  const isFirstPage = useRef(true)
  const isChanging = location.pathname !== shown.pathname

  // Close over the old page, then switch.
  useEffect(() => {
    const curtain = curtainRef.current
    if (!isChanging || !curtain) return

    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const panels = curtain.querySelectorAll(PANELS)
    const timeline = gsap.timeline({
      onComplete: () => {
        scheduleEnter(isReduced ? 0 : CLOSED_PAUSE)
        setShown(location)
      }
    })

    gsap.killTweensOf([curtain, panels, '.page-curtain-logo'])
    timeline
      .set(curtain, { autoAlpha: 1 })
      .set('.page-curtain-logo', { opacity: 0, y: 40 })
      .fromTo(panels, { yPercent: 100 }, { yPercent: 0, duration: 0.6, stagger: 0.08, ease: 'power4.inOut' })
      .to('.page-curtain-logo', { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }, '-=0.25')
    if (isReduced) timeline.progress(1)

    return () => {
      // Going back before it has closed: there is no new page to open, so retreat.
      if (timeline.progress() < 1) {
        timeline.kill()
        gsap.to(curtain, { autoAlpha: 0, duration: 0.3 })
      }
    }
  }, [isChanging, location])

  // Open on the new page.
  useEffect(() => {
    const curtain = curtainRef.current
    if (!curtain) return

    const timeline = gsap.timeline()
    if (isFirstPage.current) {
      isFirstPage.current = false
      timeline
        // The crown is drawn like a neon tube lighting up, then the name comes in under it.
        .from('.page-curtain-logo .crown-line', { drawSVG: 0, duration: 0.9, stagger: 0.04, ease: 'power2.inOut' }, 0)
        .from('.page-curtain-logo .crown-dot', { scale: 0, transformOrigin: '50% 50%', duration: 0.5, stagger: 0.08, ease: 'back.out(2)' }, 0.6)
        .from('.page-curtain-logo > span', { opacity: 0, y: 24, letterSpacing: '0.6em', duration: 0.9, ease: 'power3.out' }, 0.45)
        .addLabel('open', INTRO_DURATION)
    } else {
      timeline.addLabel('open', CLOSED_PAUSE)
    }

    timeline
      .to('.page-curtain-logo', { opacity: 0, y: -60, duration: 0.4, ease: 'power2.in' }, 'open-=0.1')
      .to('.page-curtain-front', { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, 'open')
      .to('.page-curtain-back', { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, 'open+=0.12')
      .set(curtain, { autoAlpha: 0 })

    // The new page, or the same page in another language, has a different height.
    ScrollTrigger.refresh()
  }, [shown.pathname])

  return { location: isChanging ? shown : location, curtainRef }
}

export default usePageTransition
