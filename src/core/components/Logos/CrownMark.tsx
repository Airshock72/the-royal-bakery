/**
 * The bakery's mark: a crown drawn over three ears of wheat. Redrawn from the sticker on its cake boxes as single
 * strokes, so it can be drawn on like a neon tube. Swap the paths for the original artwork when it is available.
 */
const CROWN = [
  'M2 22C10 26 17 25 22 18',
  'M42 18C47 25 54 26 62 22',
  'M22 18C26 14 29 9 32 5 35 9 38 14 42 18'
]
const DOTS = [{ cx: 2, cy: 22 }, { cx: 32, cy: 3 }, { cx: 62, cy: 22 }]

/** One almond-shaped grain on each side of the stem, at height y. */
const getGrains = (y: number): Array<string> => [
  `M32 ${y}C29 ${y - 0.8} 27.300 ${y - 3.2} 27.300 ${y - 6.3}C30.300 ${y - 5.6} 31.900 ${y - 3.3} 32 ${y}`,
  `M32 ${y}C35 ${y - 0.8} 36.700 ${y - 3.2} 36.700 ${y - 6.3}C33.700 ${y - 5.6} 32.100 ${y - 3.3} 32 ${y}`
]
const EAR = [
  'M32 48V24',
  ...[42, 36, 30, 24].flatMap(getGrains),
  'M32 24C30.800 21.500 31 18.500 32 16.500 33 18.500 33.200 21.500 32 24'
]

/** The ear of wheat, rotated about the foot of its stem for the two side ears. */
const Ear = ({ rotation = 0, scale = 1 }: { rotation?: number, scale?: number }) => (
  <g transform={`rotate(${rotation} 32 48) translate(32 48) scale(${scale}) translate(-32 -48)`}>
    {EAR.map(path => <path key={path} d={path} className='crown-line' />)}
  </g>
)

interface CrownMarkProps {
  className?: string
  strokeWidth?: number
}

const CrownMark = ({ className = '', strokeWidth = 1.6 }: CrownMarkProps) => (
  <svg viewBox='0 0 64 50' fill='none' aria-hidden='true' overflow='visible' className={className}>
    <g stroke='currentColor' strokeWidth={strokeWidth} strokeLinecap='round' strokeLinejoin='round'>
      {CROWN.map(path => <path key={path} d={path} className='crown-line' />)}
      <Ear />
      <Ear rotation={-50} scale={0.82} />
      <Ear rotation={50} scale={0.82} />
    </g>
    {DOTS.map(dot => <circle key={dot.cx} {...dot} r={1.7} fill='currentColor' className='crown-dot' />)}
  </svg>
)

export default CrownMark
