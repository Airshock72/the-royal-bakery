import type { Ref } from 'react'
import CrownMark from 'src/core/components/Logos/CrownMark.tsx'

interface PageCurtainProps {
  ref: Ref<HTMLDivElement>
}

/** Closes over the old page and opens on the new one. usePageTransition animates it. */
const PageCurtain = ({ ref }: PageCurtainProps) => (
  <div ref={ref} aria-hidden='true' className='page-curtain'>
    <div className='page-curtain-back' />
    <div className='page-curtain-front'>
      <div className='page-curtain-logo flex flex-col items-center gap-6'>
        <CrownMark strokeWidth={1.6} className='neon-stroke h-24 w-auto text-[#ffcf7a] md:h-28' />
        <span className='font-heading text-2xl tracking-[0.3em] [text-indent:0.3em] text-[#fff1d2] uppercase md:text-3xl'>Royal Bakery</span>
      </div>
    </div>
  </div>
)

export default PageCurtain
