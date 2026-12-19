import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import FloatingWheat from 'src/core/components/Decor/FloatingWheat.tsx'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import ProductImage from 'src/core/components/Images/ProductImage.tsx'
import CrownMark from 'src/core/components/Logos/CrownMark.tsx'
import PriceTag from 'src/core/components/Menu/PriceTag.tsx'
import { bakery } from 'src/data/bakery.ts'
import { findItem } from 'src/data/menu.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useOpenStatus from 'src/hooks/useOpenStatus.ts'
import useHeroAnimation from 'src/modules/home/hooks/useHeroAnimation.ts'

const EARS = [
  { className: 'top-[18%] left-[44%] w-7 text-gold/30 max-lg:hidden', rotation: 22, parallax: 180 },
  { className: 'bottom-[12%] left-[46%] w-9 text-gold/20 max-lg:hidden', rotation: -28, parallax: -160 },
  { className: 'top-[12%] right-[3%] w-8 text-gold/25', rotation: -16, parallax: 140 }
]

const PICK = findItem('basque-cheesecake')

/** One screen high on large screens, with the floating header on top of it. On phones it grows with its content. */
const HeroSection = () => {
  const { t, to, locale } = useLocale()
  const { label: statusLabel, status } = useOpenStatus()
  const ref = useHeroAnimation()

  return (
    <section ref={ref} id='home' className='grain relative flex overflow-hidden lg:min-h-dvh'>
      {/* Fades out at the bottom, so the next section starts without an edge. */}
      <div aria-hidden='true' className='absolute inset-0 mask-b-from-60%'>
        <div className='hero-aurora aurora -top-1/4 -right-1/6 size-[55vmax] bg-[#e9c27d] opacity-35 dark:bg-[#8a5f1e] dark:opacity-30' />
        <div className='hero-aurora aurora -bottom-1/3 -left-1/6 size-[45vmax] bg-[#f0d6b0] opacity-50 dark:bg-[#5a3418] dark:opacity-35' />
      </div>
      <div aria-hidden='true' className='hero-spotlight pointer-events-none absolute top-0 left-0 -mt-60 -ml-60 size-120 rounded-full bg-[radial-gradient(circle,rgba(255,200,110,0.16)_0%,transparent_65%)] max-lg:hidden' />
      <FloatingWheat ears={EARS} />

      <div className='container-page relative grid gap-10 pt-[calc(var(--header-space)+24px)] pb-16 lg:grid-cols-12 lg:gap-8 lg:pt-[calc(var(--header-space)+8px)] lg:pb-14'>
        <div className='hero-content lg:col-span-6 lg:self-center xl:col-span-6'>
          <p className='hero-eyebrow eyebrow'>{t.hero.eyebrow}</p>

          <h1 className='mt-6 text-[min(var(--text-hero),11dvh)] leading-(--text-hero--line-height)'>
            {t.hero.titleLines.map((line, index) => (
              <span
                key={line}
                className={`hero-title-line block ${index === t.hero.neonLine ? 'neon-text neon-pulse italic-latin' : 'text-gradient'}`}
              >
                {line}{' '}
              </span>
            ))}
          </h1>

          <p className='hero-description mt-6 max-w-120 text-lead text-ink-muted lg:mt-8'>{t.hero.description}</p>

          <div className='hero-actions mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-10'>
            <AppButton href={to('/menu')}>
              {t.actions.seeMenu}
              <ArrowRightIcon size={18} strokeWidth={2} className='arrow-icon' />
            </AppButton>
            <AppButton href={bakery.woltUrl[locale]} variant='secondary'>
              {t.actions.orderWolt}
              <ArrowUpRightIcon size={18} strokeWidth={2} className='arrow-icon arrow-icon-diagonal' />
            </AppButton>
          </div>

          <ul className='mt-10 flex flex-col gap-3 text-button text-ink-muted sm:flex-row sm:flex-wrap sm:gap-x-7'>
            {statusLabel && (
              <li className='hero-feature flex items-center gap-2.5 font-medium text-heading'>
                <span className='status-dot' data-closed={!status?.isOpen} />
                {statusLabel}
              </li>
            )}
            {t.hero.features.map(feature => (
              <li key={feature} className='hero-feature flex items-center gap-2.5'>
                <span aria-hidden='true' className='size-1 rotate-45 bg-gold' />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className='hero-photos relative lg:col-span-6 lg:col-start-7 lg:min-h-0'>
          <div className='hero-image image-frame aspect-4/5 rounded-2xl shadow-hover sm:aspect-5/4 lg:absolute lg:inset-0 lg:aspect-auto'>
            <AppImage image='hero' sizes='(min-width: 1360px) 640px, (min-width: 1024px) 48vw, 100vw' isPriority />
            <div aria-hidden='true' className='absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent' />
          </div>

          {/* The sign hangs off the photo's lower left corner. */}
          <div className='hero-sign neon-sign absolute -bottom-6 left-4 flex items-center gap-4 rounded-xl px-5 py-4 sm:left-6 lg:-left-10 lg:bottom-10 lg:px-6 lg:py-5'>
            <CrownMark strokeWidth={1.6} className='neon-stroke h-9 w-auto text-[#ffcf7a] lg:h-11' />
            <span className='hero-sign-text neon-text neon-flicker font-heading text-xl italic-latin lg:text-2xl'>{t.hero.sign}</span>
          </div>

          <div className='hero-card-wrap absolute -top-4 right-4 hidden sm:block lg:-top-2 lg:-right-4'>
            <div className='hero-card card-surface flex w-68 items-center gap-3.5 rounded-xl p-3 pr-4 backdrop-blur-xl'>
              <div className='image-frame size-16 shrink-0 rounded-lg'>
                <ProductImage item={PICK} sizes='64px' isDecorative />
              </div>
              <div className='min-w-0'>
                <p className='text-[0.6875rem] font-semibold tracking-[0.14em] text-primary uppercase'>{t.hero.cardLabel}</p>
                <p className='font-heading text-base leading-snug text-heading'>{PICK.name[locale]}</p>
                <PriceTag price={PICK.price} className='text-base' />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden='true' className='hero-scroll absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex'>
        <span className='h-12 w-px overflow-hidden bg-line'><span className='hero-scroll-line block h-full w-full bg-gold' /></span>
      </div>
    </section>
  )
}

export default HeroSection
