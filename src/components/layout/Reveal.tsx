import type { ElementType, ReactNode } from 'react'

import { useInView } from '@/lib/useInView'
import { cn } from '@/lib/utils'

interface RevealProps {
  children: ReactNode
  className?: string
  /** ms. Stagger siblings by passing 60, 120, 180. */
  delay?: number
  as?: ElementType
}

/**
 * One reveal, used everywhere, so motion stays consistent: a short rise on
 * first entry and nothing after. Reduced-motion users get the end state
 * immediately, via the global transition override.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <Tag
      ref={ref}
      data-visible={inView}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn('scroll-reveal', className)}
    >
      {children}
    </Tag>
  )
}
