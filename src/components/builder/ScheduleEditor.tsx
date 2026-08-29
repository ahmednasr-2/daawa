import { Plus, Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useI18n } from '@/i18n/useI18n'
import type { Language } from '@/i18n/types'
import type { ScheduleEvent } from '@/types/invitation'

interface ScheduleEditorProps {
  events: readonly ScheduleEvent[]
  language: Language
  onAdd: () => void
  onUpdate: (id: string, patch: Partial<ScheduleEvent>) => void
  onRemove: (id: string) => void
}

export function ScheduleEditor({
  events,
  language,
  onAdd,
  onUpdate,
  onRemove,
}: ScheduleEditorProps) {
  const { t } = useI18n()

  return (
    <div className="flex flex-col gap-4">
      {events.length === 0 && (
        <p className="rounded-xs border border-dashed border-sand-deep px-4 py-6 text-center text-[0.875rem] text-ink-muted">
          {t.builder.day.noEvents}
        </p>
      )}

      {events.map((event) => (
        <div
          key={event.id}
          className="flex flex-col gap-3 border-b border-sand pb-5 last:border-b-0 last:pb-0"
        >
          <div className="flex items-end gap-3">
            <div className="flex w-28 shrink-0 flex-col gap-2">
              <Label htmlFor={`${event.id}-time`}>{t.builder.day.eventTime}</Label>
              <Input
                id={`${event.id}-time`}
                type="time"
                value={event.time}
                onChange={(e) => onUpdate(event.id, { time: e.target.value })}
              />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <Label htmlFor={`${event.id}-title`}>{t.builder.day.eventTitle}</Label>
              <Input
                id={`${event.id}-title`}
                value={event.title[language]}
                onChange={(e) =>
                  onUpdate(event.id, {
                    title: { ...event.title, [language]: e.target.value },
                  })
                }
              />
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => onRemove(event.id)}
              className="shrink-0 text-ink-muted hover:text-henna"
            >
              <Trash2 className="size-4" />
              <span className="sr-only">{t.builder.day.removeEvent}</span>
            </Button>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor={`${event.id}-detail`}>{t.builder.day.eventDetail}</Label>
            <Input
              id={`${event.id}-detail`}
              value={event.detail?.[language] ?? ''}
              onChange={(e) =>
                onUpdate(event.id, {
                  detail: {
                    en: event.detail?.en ?? '',
                    ar: event.detail?.ar ?? '',
                    [language]: e.target.value,
                  },
                })
              }
            />
          </div>
        </div>
      ))}

      <Button variant="outline" size="sm" onClick={onAdd} className="self-start">
        <Plus className="size-4" />
        {t.builder.day.addEvent}
      </Button>
    </div>
  )
}
