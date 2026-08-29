import { Check } from 'lucide-react'

import { InvitationSurface } from '@/components/invitation/InvitationSurface'
import { TEMPLATE_LIST } from '@/data/templates'
import { useI18n } from '@/i18n/useI18n'
import { cn } from '@/lib/utils'
import type { TemplateId } from '@/types/invitation'

interface TemplateSelectorProps {
  label: string
  value: TemplateId
  onChange: (templateId: TemplateId) => void
}

/**
 * Each swatch is the template's own palette and display face, so the choice is
 * made on what the design looks like rather than on its name.
 */
export function TemplateSelector({ label, value, onChange }: TemplateSelectorProps) {
  const { localize } = useI18n()

  return (
    <fieldset>
      <legend className="sr-only">{label}</legend>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {TEMPLATE_LIST.map((template) => {
          const selected = template.id === value

          return (
            <label
              key={template.id}
              className={cn(
                'group relative cursor-pointer overflow-hidden rounded-xs border transition-colors',
                'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-ink',
                selected
                  ? 'border-ink'
                  : 'border-sand hover:border-ink-muted',
              )}
            >
              <input
                type="radio"
                name="template"
                value={template.id}
                checked={selected}
                onChange={() => onChange(template.id)}
                className="sr-only"
              />

              <InvitationSurface
                template={template}
                className="flex aspect-4/3 flex-col items-center justify-center gap-2 px-3"
              >
                <span className="font-invite text-lg leading-none text-iv-ink">
                  Aa
                </span>
                <span className="h-px w-8 bg-iv-accent" aria-hidden="true" />
                <span className="flex gap-1" aria-hidden="true">
                  {['bg-iv-ink', 'bg-iv-accent', 'bg-iv-surface'].map((tone) => (
                    <span
                      key={tone}
                      className={cn('size-2 rounded-full border border-iv-rule', tone)}
                    />
                  ))}
                </span>
              </InvitationSurface>

              <span className="flex items-center justify-between gap-2 border-t border-sand bg-paper px-3 py-2">
                <span className="font-body text-[0.8125rem] text-ink">
                  {localize(template.name)}
                </span>
                {selected && (
                  <Check className="size-3.5 shrink-0 text-gold-ink" aria-hidden="true" />
                )}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
