import { type RefObject, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useGsap, { type GsapCleanup, type GsapScope } from 'src/hooks/useGsap.ts'
import { motion } from 'src/core/motion'
import { getEnterDelay } from 'src/core/motion/pageEnter.ts'

const MAX_TILT = 7

/** Where each kind of data-reveal comes from. */
const getOrigin = (kind: string | undefined, distance: number): gsap.TweenVars => {
  switch (kind) {
  case 'left': return { x: -distance * 1.6 }
  case 'right': return { x: distance * 1.6 }
  case 'scale': return { scale: 0.9 }
  default: return { y: distance }
  }
}

const createReveals = ({ scope, isDesktop }: GsapScope) => {
  const distance = isDesktop ? 45 : 24

  gsap.utils.toArray<HTMLElement>('[data-reveal]', scope).forEach((element) => {
    // Phones are too narrow for sideways movement.
    gsap.set(element, { ...getOrigin(isDesktop ? element.dataset.reveal : undefined, distance), opacity: 0 })
    ScrollTrigger.create({
      trigger: element,
      start: 'top 88%',
      once: true,
      onEnter: () => gsap.to(element, {
        x: 0, y: 0, scale: 1, opacity: 1,
        duration: motion.slow,
        delay: getEnterDelay(),
        ease: motion.ease.smooth,
        // A leftover transform would disable the CSS hover effects.
        clearProps: 'transform,opacity'
      })
    })
  })

  gsap.utils.toArray<HTMLElement>('[data-reveal-image]', scope).forEach((element) => {
    gsap.set(element, { clipPath: 'inset(0% 0% 100% 0% round 36px)' })
    ScrollTrigger.create({
      trigger: element,
      start: 'top 85%',
      once: true,
      onEnter: () => gsap.to(element, {
        clipPath: 'inset(0% 0% 0% 0% round 36px)',
        duration: 1.3,
        delay: getEnterDelay(),
        ease: motion.ease.reveal,
        clearProps: 'clipPath'
      })
    })
  })

  // Children are batched, so a tall single-column group on mobile reveals as you reach it, not all at once.
  const groupItems = gsap.utils.toArray<HTMLElement>('[data-reveal-group] > *', scope)
  if (groupItems.length === 0) return

  gsap.set(groupItems, { y: distance * 1.3, rotationX: isDesktop ? -18 : 0, transformPerspective: 900, transformOrigin: '50% 100%', opacity: 0 })
  ScrollTrigger.batch(groupItems, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => gsap.to(batch, {
      y: 0,
      rotationX: 0,
      opacity: 1,
      duration: motion.slow,
      delay: getEnterDelay(),
      stagger: motion.stagger,
      ease: motion.ease.smooth,
      clearProps: 'transform,transformOrigin,opacity'
    })
  })
}

const createParallax = ({ scope, isDesktop }: GsapScope) => {
  gsap.utils.toArray<HTMLElement>('[data-parallax]', scope).forEach((element) => {
    gsap.to(element, {
      y: Number(element.dataset.parallax) * (isDesktop ? 1 : 0.5),
      ease: 'none',
      scrollTrigger: { trigger: element.closest('section') ?? element, start: 'top bottom', end: 'bottom top', scrub: 1 }
    })
  })

  gsap.utils.toArray<HTMLElement>('[data-parallax-image] img', scope).forEach((image) => {
    gsap.fromTo(image, { scale: 1.16, yPercent: -6 }, {
      yPercent: 6,
      ease: 'none',
      scrollTrigger: { trigger: image.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
    })
  })
}

/** Cards turn towards the pointer. One listener for the page, so cards rendered later work too. */
const createTilt = (scope: HTMLElement): GsapCleanup => {
  let card: HTMLElement | null = null

  const release = () => {
    if (!card) return
    gsap.to(card, { rotationX: 0, rotationY: 0, y: 0, duration: 0.6, ease: motion.ease.smooth, overwrite: 'auto', clearProps: 'transform' })
    card = null
  }

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const next = (event.target as Element).closest<HTMLElement>('[data-tilt]')
    if (next !== card) release()
    // A card that is still being revealed stays with that animation.
    if (!next || Number(getComputedStyle(next).opacity) < 1) return
    card = next

    const { left, top, width, height } = next.getBoundingClientRect()
    gsap.to(next, {
      rotationX: ((event.clientY - top) / height - 0.5) * -MAX_TILT,
      rotationY: ((event.clientX - left) / width - 0.5) * MAX_TILT,
      y: -6,
      transformPerspective: 900,
      duration: 0.4,
      ease: motion.ease.standard,
      overwrite: 'auto'
    })
  }

  scope.addEventListener('pointermove', onPointerMove)
  scope.addEventListener('pointerleave', release)
  return () => {
    scope.removeEventListener('pointermove', onPointerMove)
    scope.removeEventListener('pointerleave', release)
  }
}

const animatePage = (context: GsapScope): GsapCleanup | undefined => {
  createReveals(context)
  createParallax(context)
  return context.isDesktop ? createTilt(context.scope) : undefined
}

/**
 * Animates marked descendants of the returned ref:
 * - data-reveal, or data-reveal="left|right|scale": appears when scrolled into view
 * - data-reveal-image: opens from the top
 * - data-reveal-group: its children appear one after another
 * - data-parallax="-80": moves by that many pixels while its section crosses the screen
 * - data-parallax-image: the photo drifts inside its frame
 * - data-tilt: turns towards the mouse
 */
const useScrollReveal = <T extends HTMLElement>(): RefObject<T | null> => {
  const ref = useGsap<T>(animatePage)

  // Web fonts change text height, which moves every trigger below.
  useEffect(() => {
    let isActive = true
    document.fonts.ready.then(() => { if (isActive) ScrollTrigger.refresh() })
    return () => { isActive = false }
  }, [])

  return ref
}

export default useScrollReveal
