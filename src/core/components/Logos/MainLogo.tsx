import CrownMark from 'src/core/components/Logos/CrownMark.tsx'

/** Compact horizontal logo for the header: the crown beside a two-line wordmark. */
const MainLogo = () => (
  <span className='group flex items-center gap-2.5 whitespace-nowrap text-heading'>
    <CrownMark className='h-9 w-auto shrink-0 text-gold transition-[filter,rotate] duration-500 ease-premium group-hover:-rotate-6 group-hover:drop-shadow-[0_0_8px_var(--neon)]' />
    <span lang='en' className='flex flex-col leading-none'>
      <span className='font-heading text-[0.625rem] font-semibold tracking-[0.42em] text-ink-muted'>THE</span>
      <span className='font-heading text-xl font-medium tracking-[0.02em]'>Royal Bakery</span>
    </span>
  </span>
)

export default MainLogo
