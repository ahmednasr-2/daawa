import * as React from 'react'

import { cn } from '@/lib/utils'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'field-sizing-content flex min-h-24 w-full rounded-xs border border-sand-deep bg-paper px-3.5 py-2.5',
        'font-body text-[0.9375rem] leading-relaxed text-ink transition-colors outline-none',
        'placeholder:text-ink-muted/70',
        'selection:bg-gold-wash selection:text-ink',
        'hover:border-ink-muted',
        'focus-visible:border-ink focus-visible:outline-1 focus-visible:outline-offset-0 focus-visible:outline-ink',
        'disabled:pointer-events-none disabled:opacity-50',
        'aria-invalid:border-henna aria-invalid:focus-visible:outline-henna',
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
