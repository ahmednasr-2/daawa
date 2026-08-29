import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  body?: string
  align?: 'start' | 'center'
  className?: string
  /** Inverts for the one charcoal section. */
  tone?: 'ink' | 'paper'
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = 'start',
  className,
  tone = 'ink',
}: SectionHeadingProps) {
  const centred = align === 'center'

  return (
    <header
      className={cn(
        'flex flex-col gap-4',
        centred ? 'items-center text-center' : 'items-start text-start',
        className,
      )}
    >
      <span
        className={cn(
          'eyebrow flex items-center gap-3',
          tone === 'paper' ? 'text-paper/55' : 'text-gold-ink',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'h-px w-8',
            tone === 'paper' ? 'bg-paper/35' : 'bg-gold/60',
          )}
        />
        {eyebrow}
      </span>

      <h2
        className={cn(
          'font-display text-[clamp(1.875rem,1.1rem+2.6vw,3rem)] leading-[1.1] font-normal tracking-[-0.015em]',
          tone === 'paper' ? 'text-paper' : 'text-ink',
          centred && 'max-w-2xl',
        )}
      >
        {title}
      </h2>

      {body && (
        <p
          className={cn(
            'max-w-xl text-[1.0625rem] leading-relaxed',
            tone === 'paper' ? 'text-paper/70' : 'text-ink-soft',
          )}
        >
          {body}
        </p>
      )}
    </header>
  )
}
