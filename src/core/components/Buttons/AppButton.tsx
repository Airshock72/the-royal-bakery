import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export type AppButtonVariant = 'primary' | 'secondary' | 'ghost'

interface AppButtonProps {
  /** Internal paths use the router; tel: and https: links render a plain anchor. */
  href: string
  children: ReactNode
  variant?: AppButtonVariant
  isCompact?: boolean
  className?: string
  onClick?: () => void
  /** Router state for internal links. */
  state?: unknown
}

const variantClassNames: Record<AppButtonVariant, string> = {
  primary: 'app-btn-primary',
  secondary: 'app-btn-secondary',
  ghost: 'app-btn-ghost'
}

const AppButton = ({ href, children, variant = 'primary', isCompact = false, className = '', onClick, state }: AppButtonProps) => {
  const classNames = `app-btn ${variantClassNames[variant]} ${isCompact ? 'app-btn-compact' : ''} ${className}`

  if (href.startsWith('/')) {
    return <Link to={href} state={state} className={classNames} onClick={onClick}>{children}</Link>
  }

  const externalProps = href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return <a href={href} className={classNames} onClick={onClick} {...externalProps}>{children}</a>
}

export default AppButton
