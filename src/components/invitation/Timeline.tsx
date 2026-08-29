import { useI18n } from '@/i18n/useI18n'
import type { ScheduleEvent } from '@/types/invitation'

interface TimelineProps {
  events: readonly ScheduleEvent[]
}

/**
 * The one place a numbered spine would be wrong: guests care about the clock,
 * not the ordinal. The times themselves carry the sequence.
 */
export function Timeline({ events }: TimelineProps) {
  const { localize, language } = useI18n()

  const formatClock = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number)
    if (Number.isNaN(hours) || Number.isNaN(minutes)) return time
    const date = new Date(2000, 0, 1, hours, minutes)
    return new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-GB', {
      hour: 'numeric',
      minute: '2-digit',
    }).format(date)
  }

  return (
    <ol className="relative flex flex-col">
      {events.map((event, index) => (
        <li key={event.id} className="relative flex gap-5 text-start">
          {/* The rail, drawn per row so it stops cleanly at the last dot. */}
          <div className="relative flex w-16 shrink-0 justify-end pt-0.5">
            <time className="font-invite-body text-sm tabular-nums text-iv-accent">
              {formatClock(event.time)}
            </time>
          </div>

          <div className="relative flex flex-col items-center">
            <span className="mt-1.5 size-1.5 shrink-0 rotate-45 border border-iv-accent bg-iv-paper" />
            {index < events.length - 1 && (
              <span className="w-px flex-1 bg-iv-rule" aria-hidden="true" />
            )}
          </div>

          <div className="flex flex-1 flex-col gap-1 pb-8 last:pb-0">
            <h3 className="font-invite text-lg leading-tight text-iv-ink">
              {localize(event.title)}
            </h3>
            {event.detail && (
              <p className="text-sm leading-relaxed text-iv-ink-muted">
                {localize(event.detail)}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
