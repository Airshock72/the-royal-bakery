import { LeafIcon } from 'lucide-react'
import ProductImage from 'src/core/components/Images/ProductImage.tsx'
import PriceTag from 'src/core/components/Menu/PriceTag.tsx'
import type { MenuItem } from 'src/data/menu.ts'
import useLocale from 'src/hooks/useLocale.ts'

interface MenuRowProps {
  item: MenuItem
}

/** One line of the menu: photo, name, a row of dots and the price, with the details underneath. */
const MenuRow = ({ item }: MenuRowProps) => {
  const { t, locale } = useLocale()
  const details = [item.description?.[locale], item.weight && `${item.weight} ${t.menu.grams}`].filter(Boolean).join(' · ')

  return (
    <div className='group flex items-center gap-4 py-4'>
      <div className='image-frame size-16 shrink-0 rounded-full ring-1 ring-(--card-border) transition-shadow duration-500 group-hover:shadow-(--neon-ring) md:size-[4.5rem]'>
        <ProductImage item={item} sizes='72px' isDecorative />
      </div>
      <div className='min-w-0 flex-1'>
        <div className='flex items-baseline'>
          <h3 className='font-heading text-lg leading-snug text-heading transition-colors group-hover:text-primary md:text-xl'>{item.name[locale]}</h3>
          <span aria-hidden='true' className='menu-leader' />
          <PriceTag price={item.price} className='text-lg md:text-xl' />
        </div>
        {(details || item.isLenten) && (
          <p className='mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-caption text-ink-muted'>
            {details && <span>{details}</span>}
            {item.isLenten && (
              <span className='badge'>
                <LeafIcon size={12} strokeWidth={2} className='text-success' />
                {t.menu.lenten}
              </span>
            )}
          </p>
        )}
      </div>
    </div>
  )
}

export default MenuRow
