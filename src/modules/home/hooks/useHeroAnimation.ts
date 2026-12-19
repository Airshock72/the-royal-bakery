import type { RefObject } from 'react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { motion } from 'src/core/motion'
import { getEnterDelay } from 'src/core/motion/pageEnter.ts'
import useGsap, { type GsapCleanup, type GsapScope } from 'src/hooks/useGsap.ts'

/** A soft light that follows the pointer across the hero, like a lamp over the counter. */
const followPointer = (scope: HTMLElement): GsapCleanup => {
  const light = scope.querySelector<HTMLElement>('.hero-spotlight')
  if (!light) return () => undefined

  const moveX = gsap.quickTo(light, 'x', { duration: 0.9, ease: 'power3.out' })
  const moveY = gsap.quickTo(light, 'y', { duration: 0.9, ease: 'power3.out' })
  const onPointerMove = (event: PointerEvent) => {
    const { left, top } = scope.getBoundingClientRect()
    moveX(event.clientX - left)
    moveY(event.clientY - top)
  }

  scope.addEventListener('pointermove', onPointerMove)
  return () => scope.removeEventListener('pointermove', onPointerMove)
}

/** Selectors are resolved inside the hero only: the GSAP context is scoped to its ref. */
const animateHero = ({ scope, isDesktop }: GsapScope): GsapCleanup | undefined => {
  const title = SplitText.create('.hero-title-line', { type: 'words,chars', charsClass: 'split-part' })

  gsap.timeline({ delay: getEnterDelay(), defaults: { ease: motion.ease.premium } })
    .from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.9, clearProps: 'transform,opacity' }, 0)
    .from(title.chars, { yPercent: 110, rotationX: -70, opacity: 0, duration: 1.3, stagger: 0.022, clearProps: 'transform,opacity' }, 0.05)
    .from('.hero-image', { clipPath: 'inset(100% 0% 0% 0% round 40px)', duration: 1.5, ease: motion.ease.reveal, clearProps: 'clipPath' }, 0.1)
    .from('.hero-image img', { scale: 1.35, duration: 2, ease: motion.ease.smooth, clearProps: 'transform' }, 0.1)
    .from('.hero-description', { y: 40, opacity: 0, duration: 1.1, clearProps: 'transform,opacity' }, 0.6)
    .from('.hero-actions > *', { y: 30, scale: 0.92, opacity: 0, duration: 0.9, stagger: 0.1, clearProps: 'transform,opacity' }, 0.75)
    .from('.hero-feature', { x: -20, opacity: 0, duration: 0.8, stagger: 0.08, clearProps: 'transform,opacity' }, 0.9)
    // The sign switches on: the tube is drawn, then catches and flickers before it holds.
    .from('.hero-sign', { y: 30, opacity: 0, duration: 0.9, clearProps: 'transform,opacity' }, 0.9)
    .from('.hero-sign .crown-line', { drawSVG: 0, duration: 1.1, stagger: 0.03, ease: 'power2.inOut' }, 1)
    .fromTo('.hero-sign-text', { opacity: 0 }, { keyframes: { opacity: [0, 1, 0.2, 1, 0.5, 1] }, duration: 0.8, ease: 'none' }, 1.5)
    .from('.hero-card', { y: 40, rotation: 6, opacity: 0, duration: 1.1, clearProps: 'transform,opacity' }, 1.1)
    .from('.hero-scroll', { opacity: 0, duration: 1 }, 1.4)

  // The light behind the hero never quite stands still.
  gsap.utils.toArray<HTMLElement>('.hero-aurora').forEach((blob, index) => {
    gsap.to(blob, { xPercent: index % 2 ? 16 : -14, yPercent: index % 2 ? -10 : 12, scale: 1.12, duration: 10 + index * 2, ease: 'sine.inOut', repeat: -1, yoyo: true })
  })
  gsap.to('.hero-card', { y: -12, duration: 3.2, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: getEnterDelay() + 2.2 })
  gsap.to('.hero-scroll-line', { scaleY: 0, transformOrigin: '50% 100%', duration: 1.4, ease: 'power2.inOut', repeat: -1, yoyo: true })

  if (!isDesktop) return

  // Leaving the hero, its layers move apart.
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: scope, start: 'top top', end: 'bottom top', scrub: true } })
    .to('.hero-content', { y: 160, opacity: 0 }, 0)
    .to('.hero-photos', { y: -60, scale: 0.95 }, 0)
    .to('.hero-sign', { y: -140 }, 0)
    .to('.hero-card-wrap', { y: -220 }, 0)

  return followPointer(scope)
}

const useHeroAnimation = (): RefObject<HTMLElement | null> => useGsap<HTMLElement>(animateHero)

export default useHeroAnimation
