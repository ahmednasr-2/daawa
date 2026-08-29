import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'

import { cn } from '@/lib/utils'

/**
 * Daawa buttons are crisp rather than pill-shaped, and the primary variant
 * carries a hairline inset frame borrowed from engraved stationery borders.
 */
const buttonVariants = cva(
  [
    'relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap',
    'font-body font-medium rounded-xs transition-[background-color,color,border-color,box-shadow,transform] duration-200 ease-out',
    'outline-none disabled:pointer-events-none disabled:opacity-45',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default: [
          'bg-ink text-paper hover:bg-[#2b2823] active:translate-y-px',
          'after:pointer-events-none after:absolute after:inset-[3px] after:rounded-[1px]',
          'after:border after:border-paper/20',
        ],
        outline:
          'border border-sand-deep bg-transparent text-ink hover:border-ink hover:bg-linen/60 active:translate-y-px',
        gold: 'border border-gold/70 bg-transparent text-gold-ink hover:border-gold hover:bg-gold-wash/60 active:translate-y-px',
        secondary: 'bg-linen text-ink hover:bg-sand/70 active:translate-y-px',
        ghost: 'text-ink-soft hover:bg-linen hover:text-ink',
        link: 'text-ink underline decoration-gold decoration-1 underline-offset-[6px] hover:decoration-ink',
        destructive: 'bg-henna text-paper hover:bg-henna/90',
      },
      size: {
        sm: 'h-9 gap-1.5 px-3.5 text-[0.8125rem]',
        default: 'h-11 px-5 text-[0.9375rem]',
        lg: 'h-13 px-7 text-base',
        icon: 'size-11',
        'icon-sm': 'size-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }

function Button({
  className,
  variant,
  size,
  asChild = false,
  type,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : 'button'

  return (
    <Comp
      data-slot="button"
      type={asChild ? undefined : (type ?? 'button')}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
export type { ButtonProps }
