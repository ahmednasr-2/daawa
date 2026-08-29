import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface ContainerProps {
  children: ReactNode
  className?: string
  /** `narrow` for reading measures, `wide` for the showcase rail. */
  width?: 'narrow' | 'default' | 'wide'
}

const WIDTHS = {
  narrow: 'max-w-3xl',
  default: 'max-w-6xl',
  wide: 'max-w-7xl',
} as const

export function Container({
  children,
  className,
  width = 'default',
}: ContainerProps) {
  return (
    <div className={cn('mx-auto w-full px-5 sm:px-8', WIDTHS[width], className)}>
      {children}
    </div>
  )
}
