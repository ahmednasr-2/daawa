import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface EditorSectionProps {
  step: number
  title: string
  body?: string
  children: ReactNode
  className?: string
}

/**
 * Editor groups are numbered because the builder is a sequence — you choose a
 * design, then fill it in. The numeral is the only ornament here.
 */
export function EditorSection({
  step,
  title,
  body,
  children,
  className,
}: EditorSectionProps) {
  return (
    <section className={cn('border-t border-sand py-9 first:border-t-0 first:pt-0', className)}>
      <header className="mb-6 flex items-baseline gap-4">
        <span
          aria-hidden="true"
          className="font-invite text-[0.9375rem] tabular-nums text-gold-ink"
        >
          {String(step).padStart(2, '0')}
        </span>
        <div className="flex flex-col gap-1.5">
          <h2 className="font-display text-[1.25rem] leading-tight text-ink">
            {title}
          </h2>
          {body && (
            <p className="text-[0.875rem] leading-relaxed text-ink-muted">{body}</p>
          )}
        </div>
      </header>

      <div className="flex flex-col gap-5">{children}</div>
    </section>
  )
}
