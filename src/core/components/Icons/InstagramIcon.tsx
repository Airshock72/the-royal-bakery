interface InstagramIconProps {
  size?: number
  strokeWidth?: number
  className?: string
}

/** Lucide dropped brand icons, so the Instagram glyph is drawn here in the same outline style. */
const InstagramIcon = ({ size = 24, strokeWidth = 1.8, className = '' }: InstagramIconProps) => (
  <svg
    width={size}
    height={size}
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth={strokeWidth}
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
    className={className}
  >
    <rect x='3' y='3' width='18' height='18' rx='5' />
    <circle cx='12' cy='12' r='4' />
    <circle cx='17.500' cy='6.500' r='0.6' fill='currentColor' />
  </svg>
)

export default InstagramIcon
