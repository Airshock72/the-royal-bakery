import type { RefObject } from 'react'
import { gsap } from 'gsap'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'

/**
 * On larger screens the section stays pinned while the photos travel sideways, and each photo drifts inside its
 * frame. Scrolling faster tilts them a little. On phones the track is a normal swipeable row.
 */
const animateGallery = ({ scope, isDesktop }: GsapScope) => {
  if (!isDesktop) return

  const track = scope.querySelector<HTMLElement>('.gallery-track')
  if (!track) return
  const getDistance = () => track.scrollWidth - window.innerWidth

  const travel = gsap.to(track, {
    x: () => -getDistance(),
    ease: 'none',
    scrollTrigger: {
      trigger: scope,
      start: 'top top',
      end: () => `+=${getDistance()}`,
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const skew = gsap.utils.clamp(-6, 6, self.getVelocity() / -400)
        // The velocity falls back to zero as the scrub catches up, and the photos straighten with it.
        gsap.to('.gallery-item', { skewX: skew, duration: 0.5, ease: 'power3.out', overwrite: true })
      }
    }
  })

  gsap.utils.toArray<HTMLElement>('.gallery-item img').forEach((image) => {
    gsap.fromTo(image, { xPercent: -8, scale: 1.18 }, {
      xPercent: 8,
      ease: 'none',
      scrollTrigger: { trigger: image.parentElement, containerAnimation: travel, start: 'left right', end: 'right left', scrub: true }
    })
  })

  gsap.fromTo('.gallery-progress', { scaleX: 0 }, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { trigger: scope, start: 'top top', end: () => `+=${getDistance()}`, scrub: true, invalidateOnRefresh: true }
  })
}

const useGalleryAnimation = (): RefObject<HTMLElement | null> => useGsap<HTMLElement>(animateGallery)

export default useGalleryAnimation
