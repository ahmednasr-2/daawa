import * as React from 'react'

import { cn } from '@/lib/utils'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'h-11 w-full min-w-0 rounded-xs border border-sand-deep bg-paper px-3.5 text-[0.9375rem] text-ink',
        'font-body transition-colors outline-none',
        'placeholder:text-ink-muted/70',
        'selection:bg-gold-wash selection:text-ink',
        'hover:border-ink-muted',
        'focus-visible:border-ink focus-visible:outline-1 focus-visible:outline-offset-0 focus-visible:outline-ink',
        'disabled:pointer-events-none disabled:opacity-50',
        'aria-invalid:border-henna aria-invalid:focus-visible:outline-henna',
        // Keep the native date/time picker on brand and tappable.
        '[&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-45',
        '[&::-webkit-calendar-picker-indicator]:hover:opacity-90',
        'file:me-3 file:h-9 file:border-0 file:bg-linen file:px-3 file:text-sm file:font-medium file:text-ink',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
