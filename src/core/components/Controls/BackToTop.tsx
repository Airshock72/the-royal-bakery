import { useEffect, useRef, useState } from 'react'
import { CakeSliceIcon } from 'lucide-react'
import { gsap } from 'gsap'
import useLocale from 'src/hooks/useLocale.ts'

/** A neon ring that fills as the page is scrolled, around a slice of cake that hops on the way up. */
const BackToTop = () => {
  const { t } = useLocale()
  const [isShown, setIsShown] = useState(false)
  const ringRef = useRef<SVGCircleElement>(null)
  const iconRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const update = () => {
      const length = document.documentElement.scrollHeight - window.innerHeight
      const progress = length > 0 ? Math.min(1, Math.max(0, window.scrollY / length)) : 0
      setIsShown(window.scrollY > window.innerHeight * 0.6)
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(1 - progress)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const onClick = () => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // The button hides at the top, so keyboard focus moves there as well.
    document.getElementById('main')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: isReduced ? 'auto' : 'smooth' })

    if (isReduced) return
    gsap.timeline()
      .to(iconRef.current, { y: -10, rotation: -12, scale: 1.1, duration: 0.22, ease: 'power2.out' })
      .to(iconRef.current, { y: 0, rotation: 0, scale: 1, duration: 0.7, ease: 'bounce.out' })
  }

  return (
    <button type='button' aria-label={t.backToTop} title={t.backToTop} onClick={onClick} className={`back-to-top ${isShown ? 'is-shown' : ''}`}>
      <svg viewBox='0 0 64 64' aria-hidden='true' className='back-to-top-ring'>
        <circle cx='32' cy='32' r='29.500' className='back-to-top-track' />
        <circle ref={ringRef} cx='32' cy='32' r='29.500' pathLength='1' className='back-to-top-progress' />
      </svg>
      <span ref={iconRef} className='block'>
        <CakeSliceIcon size={24} strokeWidth={1.6} />
      </span>
    </button>
  )
}

export default BackToTop
