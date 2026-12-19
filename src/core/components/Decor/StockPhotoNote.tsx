import { bakery } from 'src/data/bakery.ts'
import useLocale from 'src/hooks/useLocale.ts'

interface StockPhotoNoteProps {
  className?: string
}

/** Stock photos must never pass for the bakery's own. Disappears when bakery.usesStockPhotos is false. */
const StockPhotoNote = ({ className = '' }: StockPhotoNoteProps) => {
  const { t } = useLocale()

  if (!bakery.usesStockPhotos) return null

  return <p className={`text-caption ${className}`}>{t.footer.stock}</p>
}

export default StockPhotoNote
