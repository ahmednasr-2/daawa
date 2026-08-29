import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Tabs as TabsPrimitive } from 'radix-ui'

import { cn } from '@/lib/utils'

function Tabs({
  className,
  orientation = 'horizontal',
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        'group/tabs flex gap-3 data-[orientation=horizontal]:flex-col',
        className,
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  'group/tabs-list inline-flex w-fit items-center justify-center text-ink-muted',
  {
    variants: {
      /** Segmented control — used for the builder's Edit / Preview switch. */
      variant: {
        segmented: 'h-11 gap-0 rounded-xs border border-sand-deep bg-linen p-1',
        /** Underlined tabs — used for editor sections. */
        line: 'h-auto gap-6 border-b border-sand bg-transparent',
      },
    },
    defaultVariants: { variant: 'segmented' },
  },
)

function TabsList({
  className,
  variant = 'segmented',
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        'relative inline-flex items-center justify-center gap-2 whitespace-nowrap font-body font-medium',
        'transition-colors outline-none disabled:pointer-events-none disabled:opacity-50',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        // Segmented
        'group-data-[variant=segmented]/tabs-list:h-full group-data-[variant=segmented]/tabs-list:flex-1',
        'group-data-[variant=segmented]/tabs-list:rounded-[2px] group-data-[variant=segmented]/tabs-list:px-4',
        'group-data-[variant=segmented]/tabs-list:text-[0.875rem]',
        'group-data-[variant=segmented]/tabs-list:data-[state=active]:bg-paper',
        'group-data-[variant=segmented]/tabs-list:data-[state=active]:text-ink',
        'group-data-[variant=segmented]/tabs-list:data-[state=active]:shadow-[0_1px_2px_rgba(28,26,23,0.09)]',
        // Line
        'group-data-[variant=line]/tabs-list:-mb-px group-data-[variant=line]/tabs-list:border-b-2',
        'group-data-[variant=line]/tabs-list:border-transparent group-data-[variant=line]/tabs-list:pb-2.5',
        'group-data-[variant=line]/tabs-list:text-[0.8125rem]',
        'group-data-[variant=line]/tabs-list:data-[state=active]:border-gold',
        'group-data-[variant=line]/tabs-list:data-[state=active]:text-ink',
        'hover:text-ink',
        className,
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn('flex-1 outline-none', className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
