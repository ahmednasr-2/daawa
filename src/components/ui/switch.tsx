import * as React from 'react'
import { Switch as SwitchPrimitive } from 'radix-ui'

import { cn } from '@/lib/utils'

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        'peer group/switch inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5',
        'border border-transparent transition-colors outline-none',
        'data-[state=unchecked]:bg-sand-deep data-[state=checked]:bg-ink',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          'pointer-events-none block size-5 rounded-full bg-paper shadow-[0_1px_2px_rgba(28,26,23,0.25)]',
          'transition-transform data-[state=unchecked]:translate-x-0',
          // The thumb travels toward the reading edge in both directions.
          'data-[state=checked]:translate-x-5 rtl:data-[state=checked]:-translate-x-5',
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
