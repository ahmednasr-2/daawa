import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface InvitationSectionProps {
  id?: string
  eyebrow?: string
  title?: string
  children: ReactNode
  className?: string
  /** Alternate bands give the long scroll a rhythm. */
  band?: boolean
  contentClassName?: string
}

/**
 * One section shell for the whole invitation, so vertical rhythm and the
 * eyebrow treatment cannot drift between sections.
 */
export function InvitationSection({
  id,
  eyebrow,
  title,
  children,
  className,
  band = false,
  contentClassName,
}: InvitationSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'px-6 py-14 sm:py-20',
        band && 'bg-iv-surface',
        className,
      )}
    >
      <div className={cn('mx-auto w-full max-w-2xl', contentClassName)}>
        {(eyebrow || title) && (
          <header className="mb-8 flex flex-col items-center gap-3 text-center sm:mb-10">
            {eyebrow && <span className="eyebrow text-iv-accent">{eyebrow}</span>}
            {title && (
              <h2 className="font-invite text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-tight text-iv-ink">
                {title}
              </h2>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
