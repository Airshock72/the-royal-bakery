import { PhoneIcon } from 'lucide-react'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import InstagramIcon from 'src/core/components/Icons/InstagramIcon.tsx'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import ProductImage from 'src/core/components/Images/ProductImage.tsx'
import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import { bakery } from 'src/data/bakery.ts'
import { findItem } from 'src/data/menu.ts'
import useLocale from 'src/hooks/useLocale.ts'

const CAKES = ['chocolate-cherry-cake', 'banana-cake'].map(findItem)

const CakesSection = () => {
  const { t } = useLocale()

  return (
    <section id='cakes' aria-labelledby='cakes-title' className='section-y relative overflow-hidden bg-(image:--gradient-section)'>
      <div className='container-page grid gap-16 lg:grid-cols-12 lg:gap-12'>
        <div className='relative order-2 lg:order-1 lg:col-span-6'>
          <div data-reveal-image data-parallax-image className='image-frame aspect-4/5 rounded-2xl'>
            <AppImage image='celebrationCake' sizes='(min-width: 1024px) 46vw, 100vw' />
          </div>
          <ul className='absolute -right-2 -bottom-10 flex gap-3 md:-right-8'>
            {CAKES.map((cake, index) => (
              <li key={cake.slug} data-parallax={index ? -60 : -110} className='image-frame size-28 rounded-xl border-4 border-background shadow-hover md:size-40'>
                <ProductImage item={cake} sizes='160px' />
              </li>
            ))}
          </ul>
        </div>

        <div className='order-1 lg:order-2 lg:col-span-6 lg:self-center lg:pl-6'>
          <SectionHeading id='cakes-title' eyebrow={t.cakes.eyebrow} title={t.cakes.title} description={t.cakes.text} />

          <ol data-reveal-group className='mt-12 border-t border-line'>
            {t.cakes.occasions.map(({ title, text }, index) => (
              <li key={title} className='group relative flex gap-6 border-b border-line py-6'>
                {/* A neon line runs along the row on hover. */}
                <span aria-hidden='true' className='absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-gold shadow-[0_0_12px_var(--neon)] transition-transform duration-700 ease-premium group-hover:scale-x-100' />
                <span aria-hidden='true' className='pt-1 font-heading text-sm text-gold tabular-nums'>0{index + 1}</span>
                <div>
                  <h3 className='text-card text-heading transition-colors duration-300 group-hover:text-primary'>{title}</h3>
                  <p className='mt-1.5 text-ink-muted'>{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div data-reveal className='mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center'>
            <AppButton href={bakery.instagramUrl}>
              <InstagramIcon size={18} strokeWidth={1.8} />
              {t.actions.orderCake}
            </AppButton>
            <AppButton href={bakery.phoneHref} variant='secondary'>
              <PhoneIcon size={18} strokeWidth={1.8} />
              {bakery.phone}
            </AppButton>
          </div>
          <p data-reveal className='mt-5 text-caption text-ink-muted'>{t.cakes.note}</p>
        </div>
      </div>
    </section>
  )
}

export default CakesSection
