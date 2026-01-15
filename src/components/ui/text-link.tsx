import { forwardRef } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '@/lib/utils'

interface TextLinkProps extends Omit<LinkProps, 'className'> {
  className?: string
  variant?: 'default' | 'muted'
  underline?: 'always' | 'hover' | 'none'
}

const TextLink = forwardRef<HTMLAnchorElement, TextLinkProps>(
  ({ className, variant = 'default', underline = 'hover', children, ...props }, ref) => {
    return (
      <Link
        ref={ref}
        className={cn(
          'font-medium transition-colors duration-200',
          variant === 'default' && 'text-[var(--color-primary)] hover:text-[var(--color-primary-hover)]',
          variant === 'muted' && 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
          underline === 'always' && 'underline underline-offset-4',
          underline === 'hover' && 'hover:underline underline-offset-4',
          underline === 'none' && 'no-underline',
          className
        )}
        {...props}
      >
        {children}
      </Link>
    )
  }
)

TextLink.displayName = 'TextLink'

export { TextLink }
