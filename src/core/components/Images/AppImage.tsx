import { type ImageAsset, type ImageKey, images } from 'src/data/images.ts'
import { getImageUrl } from 'src/core/helpers/images.ts'
import useLocale from 'src/hooks/useLocale.ts'

interface AppImageProps {
  image: ImageKey
  sizes: string
  className?: string
  /** For the main above-the-fold image only. */
  isPriority?: boolean
  /** When the surrounding text already says the same thing. */
  isDecorative?: boolean
}

const AppImage = ({ image, sizes, className = '', isPriority = false, isDecorative = false }: AppImageProps) => {
  const { locale } = useLocale()
  const { file, widths, ratio, alt }: ImageAsset = images[image]
  const largest = widths[widths.length - 1]

  return (
    <img
      src={getImageUrl(file, largest)}
      srcSet={widths.map(width => `${getImageUrl(file, width)} ${width}w`).join(', ')}
      sizes={sizes}
      width={largest}
      height={Math.round(largest * ratio)}
      alt={isDecorative ? '' : alt[locale]}
      loading={isPriority ? 'eager' : 'lazy'}
      fetchPriority={isPriority ? 'high' : 'auto'}
      decoding='async'
      className={className}
    />
  )
}

export default AppImage
