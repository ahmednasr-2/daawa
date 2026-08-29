import { useId, type ReactNode } from 'react'

import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

interface FieldProps {
  label: string
  hint?: string
  /** Receives the id so the control and label stay associated. */
  children: (id: string) => ReactNode
  className?: string
}

export function Field({ label, hint, children, className }: FieldProps) {
  const id = useId()

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Label htmlFor={id}>{label}</Label>
      {children(id)}
      {hint && <p className="text-[0.75rem] leading-snug text-ink-muted">{hint}</p>}
    </div>
  )
}

interface ToggleFieldProps {
  label: string
  hint?: string
  /**
   * Receives the label's id. A switch renders as a button, which `htmlFor`
   * cannot label, so it is wired up with `aria-labelledby` instead.
   */
  children: (labelId: string) => ReactNode
}

/** A switch sits beside its label rather than under it. */
export function ToggleField({ label, hint, children }: ToggleFieldProps) {
  const labelId = useId()

  return (
    <div className="flex items-start justify-between gap-6 border-b border-sand pb-5 last:border-b-0 last:pb-0">
      <div className="flex flex-col gap-1">
        <span id={labelId} className="font-body text-[0.875rem] font-medium text-ink">
          {label}
        </span>
        {hint && (
          <span className="text-[0.75rem] leading-snug text-ink-muted">{hint}</span>
        )}
      </div>
      {children(labelId)}
    </div>
  )
}
