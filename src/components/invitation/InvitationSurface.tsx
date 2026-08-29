import type { CSSProperties, ReactNode } from 'react'

import { templateStyle } from '@/data/templates'
import { cn } from '@/lib/utils'
import type { InvitationTemplate } from '@/types/invitation'

interface InvitationSurfaceProps {
  template: InvitationTemplate
  children: ReactNode
  className?: string
  style?: CSSProperties
}

/**
 * Everything inside an invitation reads its colour from this wrapper, so
 * changing template in the builder is a custom-property swap — no re-render of
 * a different component tree, and no flash.
 */
export function InvitationSurface({
  template,
  children,
  className,
  style,
}: InvitationSurfaceProps) {
  return (
    <div
      data-template={template.id}
      style={{ ...templateStyle(template), ...style }}
      className={cn('grain bg-iv-paper text-iv-ink', className)}
    >
      {children}
    </div>
  )
}
