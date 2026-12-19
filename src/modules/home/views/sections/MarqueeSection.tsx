import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CrownMark from 'src/core/components/Logos/CrownMark.tsx'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'
import useLocale from 'src/hooks/useLocale.ts'

const SECONDS_PER_LOOP = 38

/** Runs on its own, and scrolling speeds it up or turns it around for a moment. */
const animateMarquee = ({ scope }: GsapScope) => {
  const loop = gsap.to('.marquee', { xPercent: -50, duration: SECONDS_PER_LOOP, ease: 'none', repeat: -1 })
  let direction = 1

  ScrollTrigger.create({
    trigger: scope,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (self) => {
      direction = self.direction
      const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 5)
      gsap.timeline()
        .to(loop, { timeScale: boost * direction, duration: 0.15, overwrite: true })
        .to(loop, { timeScale: direction, duration: 1.2, ease: 'power2.out' })
    }
  })
}

const MarqueeSection = () => {
  const { t } = useLocale()
  const ref = useGsap<HTMLDivElement>(animateMarquee)

  const group = (isCopy: boolean) => (
    <ul aria-hidden={isCopy || undefined} className='marquee-group'>
      {t.marquee.map((word, index) => (
        <li key={word} className='flex items-center'>
          <span className={`px-6 font-heading text-[clamp(2.5rem,1.6rem+3.6vw,5.5rem)] leading-none whitespace-nowrap md:px-10 ${index % 2 ? 'text-outline' : 'text-heading'}`}>
            {word}
          </span>
          <CrownMark strokeWidth={2} className='h-7 w-auto shrink-0 text-gold md:h-9' />
        </li>
      ))}
    </ul>
  )

  return (
    <div ref={ref} className='relative overflow-hidden border-y border-line py-8 md:py-12'>
      <div className='marquee'>
        {group(false)}
        {group(true)}
      </div>
    </div>
  )
}

export default MarqueeSection
