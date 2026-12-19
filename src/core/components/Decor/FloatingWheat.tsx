import { gsap } from 'gsap'
import WheatEar from 'src/core/components/Decor/WheatEar.tsx'
import useGsap from 'src/hooks/useGsap.ts'

interface FloatingEar {
  /** Position, size and color. */
  className: string
  rotation: number
  /** Pixels the ear travels while the section scrolls past. */
  parallax: number
}

interface FloatingWheatProps {
  ears: Array<FloatingEar>
}

const sway = () => {
  gsap.utils.toArray<SVGElement>('.floating-ear svg').forEach((ear, index) => {
    gsap.to(ear, { y: 16, rotation: '+=8', duration: 3.4 + index * 0.8, ease: 'sine.inOut', repeat: -1, yoyo: true })
  })
}

/** Ears of wheat that sway in the background and drift on scroll. The page must use useScrollReveal. */
const FloatingWheat = ({ ears }: FloatingWheatProps) => {
  const ref = useGsap<HTMLDivElement>(sway)

  return (
    <div ref={ref} aria-hidden='true' className='pointer-events-none absolute inset-0 overflow-hidden'>
      {ears.map(({ className, rotation, parallax }) => (
        <div key={className} data-parallax={parallax} className={`floating-ear absolute ${className}`}>
          <div style={{ rotate: `${rotation}deg` }}><WheatEar className='w-full' /></div>
        </div>
      ))}
    </div>
  )
}

export default FloatingWheat
