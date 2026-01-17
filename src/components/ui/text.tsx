import { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const textVariants = cva('transition-colors duration-200', {
  variants: {
    variant: {
      title: [
        'font-serif font-bold leading-tight',
        // base (< 375px)
        'text-xl',
        // xs (375px - small mobile like iPhone SE)
        'xs:text-2xl',
        // sm (640px - normal mobile devices)
        'sm:text-[26px]',
        // lg (1024px - tablets or beyond)
        'lg:text-[28px]',
      ],
      subtitle: [
        'font-serif font-semibold leading-snug',
        'text-base',
        'xs:text-lg',
        'sm:text-xl',
        'lg:text-2xl',
      ],
      body: [
        'font-sans leading-relaxed',
        'text-xs',
        'xs:text-sm',
        'sm:text-base',
        'lg:text-lg',
      ],
      caption: [
        'font-sans leading-normal',
        'text-[10px]',
        'xs:text-xs',
        'sm:text-sm',
      ],
      legal: [
        'font-sans leading-relaxed',
        'text-[10px]',
        'xs:text-xs',
        'sm:text-sm',
      ],
    },
    color: {
      primary: 'text-[var(--color-text-primary)]',
      secondary: 'text-[var(--color-text-secondary)]',
      muted: 'text-[var(--color-text-muted)]',
      inherit: 'text-inherit',
    },
    align: {
      left: 'text-left',
      center: 'text-center',
      right: 'text-right',
    },
    weight: {
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
    },
  },
  defaultVariants: {
    variant: 'body',
    color: 'primary',
    align: 'left',
  },
})

type TextElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div'

const defaultElementMap: Record<NonNullable<VariantProps<typeof textVariants>['variant']>, TextElement> = {
  title: 'h1',
  subtitle: 'h2',
  body: 'p',
  caption: 'span',
  legal: 'p',
}

export interface TextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'color'>,
    VariantProps<typeof textVariants> {
  as?: TextElement
}

const Text = forwardRef<HTMLElement, TextProps>(
  ({ className, variant = 'body', color = 'primary', align, weight, as, children, ...props }, ref) => {
    const Component = as || defaultElementMap[variant || 'body']

    return (
      <Component
        ref={ref as React.Ref<HTMLHeadingElement & HTMLParagraphElement & HTMLSpanElement & HTMLDivElement>}
        className={cn(textVariants({ variant, color, align, weight, className }))}
        {...props}
      >
        {children}
      </Component>
    )
  }
)

Text.displayName = 'Text'

export { Text, textVariants }
