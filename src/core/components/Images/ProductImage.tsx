import { getImageUrl } from 'src/core/helpers/images.ts'
import { PRODUCT_WIDTHS } from 'src/data/images.ts'
import type { MenuItem } from 'src/data/menu.ts'
import useLocale from 'src/hooks/useLocale.ts'

interface ProductImageProps {
  item: MenuItem
  sizes: string
  className?: string
  /** The name is usually right next to the photo. */
  isDecorative?: boolean
}

/** The square photo of a menu item. */
const ProductImage = ({ item, sizes, className = '', isDecorative = false }: ProductImageProps) => {
  const { locale } = useLocale()
  const largest = PRODUCT_WIDTHS[PRODUCT_WIDTHS.length - 1]

  return (
    <img
      src={getImageUrl(item.slug, largest)}
      srcSet={PRODUCT_WIDTHS.map(width => `${getImageUrl(item.slug, width)} ${width}w`).join(', ')}
      sizes={sizes}
      width={largest}
      height={largest}
      alt={isDecorative ? '' : item.name[locale]}
      loading='lazy'
      decoding='async'
      className={className}
    />
  )
}

export default ProductImage
