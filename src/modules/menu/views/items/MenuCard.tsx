import { LeafIcon } from 'lucide-react'
import ProductImage from 'src/core/components/Images/ProductImage.tsx'
import PriceTag from 'src/core/components/Menu/PriceTag.tsx'
import type { MenuItem } from 'src/data/menu.ts'
import useLocale from 'src/hooks/useLocale.ts'

interface MenuCardProps {
  item: MenuItem
}

const MenuCard = ({ item }: MenuCardProps) => {
  const { t, locale } = useLocale()
  const details = [item.description?.[locale], item.weight && `${item.weight} ${t.menu.grams}`].filter(Boolean).join(' · ')

  return (
    <article data-tilt className='group card-surface card-glow flex h-full flex-col overflow-hidden rounded-xl'>
      <div className='image-frame aspect-square'>
        <ProductImage item={item} sizes='(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw' isDecorative />
        {item.isLenten && (
          <span className='badge absolute top-3 left-3 border-transparent bg-(--glass) text-heading backdrop-blur-md'>
            <LeafIcon size={12} strokeWidth={2} className='text-success' />
            {t.menu.lenten}
          </span>
        )}
      </div>
      <div className='flex flex-1 flex-col gap-2 p-4 md:p-5'>
        <h3 className='font-heading text-base leading-snug text-heading md:text-lg'>{item.name[locale]}</h3>
        {details && <p className='text-caption text-ink-muted'>{details}</p>}
        <PriceTag price={item.price} className='mt-auto pt-2 text-xl' />
      </div>
    </article>
  )
}

export default MenuCard
