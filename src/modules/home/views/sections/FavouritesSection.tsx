import { LeafIcon } from 'lucide-react'
import ProductImage from 'src/core/components/Images/ProductImage.tsx'
import PriceTag from 'src/core/components/Menu/PriceTag.tsx'
import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import { FAVOURITES, findItem } from 'src/data/menu.ts'
import useLocale from 'src/hooks/useLocale.ts'

const items = FAVOURITES.map(findItem)

const FavouritesSection = () => {
  const { t, locale } = useLocale()

  return (
    <section id='favourites' aria-labelledby='favourites-title' className='section-y relative bg-(image:--gradient-section)'>
      <div className='container-page'>
        <SectionHeading id='favourites-title' eyebrow={t.favourites.eyebrow} title={t.favourites.title} description={t.favourites.description} />

        <ul data-reveal-group className='mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6'>
          {items.map((item, index) => (
            <li key={item.slug} data-tilt className='group card-surface card-glow relative flex flex-col overflow-hidden rounded-xl'>
              <div className='image-frame aspect-square'>
                <ProductImage item={item} sizes='(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw' />
                <span aria-hidden='true' className='absolute top-4 left-4 font-heading text-sm text-white/90 tabular-nums mix-blend-difference'>0{index + 1}</span>
              </div>
              <div className='flex flex-1 items-start justify-between gap-4 p-6'>
                <div>
                  <h3 className='text-card text-heading'>{item.name[locale]}</h3>
                  {item.description && <p className='mt-1.5 text-caption text-ink-muted'>{item.description[locale]}</p>}
                  {item.isLenten && (
                    <span className='badge mt-3'>
                      <LeafIcon size={12} strokeWidth={2} className='text-success' />
                      {t.menu.lenten}
                    </span>
                  )}
                </div>
                <PriceTag price={item.price} className='text-2xl' />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default FavouritesSection
