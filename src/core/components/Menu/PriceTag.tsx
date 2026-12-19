import { formatPrice } from 'src/core/helpers'

interface PriceTagProps {
  price: number
  className?: string
}

/** 12.50 ₾, with the lari sign in gold. */
const PriceTag = ({ price, className = '' }: PriceTagProps) => (
  <span className={`price-tag ${className}`}>
    {formatPrice(price)}
    <span className='text-[0.8em] text-gold'>₾</span>
  </span>
)

export default PriceTag
