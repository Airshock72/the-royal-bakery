import AnimatedTitle from 'src/core/components/Typography/AnimatedTitle.tsx'

interface SectionHeadingProps {
  id: string
  eyebrow: string
  title: string
  description?: string
  className?: string
  isCentered?: boolean
}

const SectionHeading = ({ id, eyebrow, title, description, className = '', isCentered = false }: SectionHeadingProps) => (
  <div className={`max-w-2xl ${isCentered ? 'mx-auto text-center' : ''} ${className}`}>
    <p data-reveal className='eyebrow mb-5'>{eyebrow}</p>
    <AnimatedTitle id={id} text={title} />
    {description && <p data-reveal className='mt-5 text-lead text-ink-muted'>{description}</p>}
  </div>
)

export default SectionHeading
