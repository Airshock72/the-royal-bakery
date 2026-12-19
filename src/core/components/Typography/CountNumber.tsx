import { type RefObject, useRef } from 'react'
import { useCountUp } from 'react-countup'

interface CountNumberProps {
  end: number
  decimals?: number
  suffix?: string
}

const isReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Counts up from zero the first time it scrolls into view. The hook, not the default export: react-countup ships
 * CommonJS only, and its default export arrives as a module object in the browser build.
 */
const CountNumber = ({ end, decimals = 0, suffix = '' }: CountNumberProps) => {
  const ref = useRef<HTMLSpanElement>(null)
  // Its types predate React 19 refs, which may hold null.
  useCountUp({ ref: ref as RefObject<HTMLElement>, end, decimals, suffix, duration: isReduced() ? 0 : 2.4, enableScrollSpy: true, scrollSpyOnce: true })

  return <span ref={ref}>{end.toFixed(decimals)}{suffix}</span>
}

export default CountNumber
