import { useI18n } from '@/i18n/useI18n'
import { formatPadded } from '@/lib/format'
import { useCountdown } from '@/lib/useCountdown'
import { cn } from '@/lib/utils'

interface CountdownProps {
  date: string
  className?: string
  size?: 'card' | 'full'
}

export function Countdown({ date, className, size = 'full' }: CountdownProps) {
  const { t, language } = useI18n()
  const countdown = useCountdown(date)
  const isCard = size === 'card'

  if (countdown.isToday) {
    return (
      <p
        className={cn(
          'text-center font-invite text-iv-accent',
          isCard ? 'text-[clamp(0.7rem,2.6cqw,0.95rem)]' : 'text-2xl',
          className,
        )}
      >
        {t.invitation.today}
      </p>
    )
  }

  if (countdown.isPast) {
    return (
      <p
        className={cn(
          'text-center text-iv-ink-muted',
          isCard ? 'text-[clamp(0.5rem,2cqw,0.7rem)]' : 'text-sm',
          className,
        )}
      >
        {t.invitation.celebrated}
      </p>
    )
  }

  const units = [
    { value: countdown.days, label: t.invitation.days },
    { value: countdown.hours, label: t.invitation.hours },
    { value: countdown.minutes, label: t.invitation.minutes },
    { value: countdown.seconds, label: t.invitation.seconds },
  ]

  return (
    <div
      className={cn('flex items-stretch justify-center', className)}
      // The whole strip updates every second; announcing that would be noise.
      aria-live="off"
    >
      {units.map((unit, index) => (
        <div
          key={unit.label}
          className={cn(
            'flex flex-1 flex-col items-center justify-center',
            isCard ? 'gap-0.5 px-1.5' : 'gap-1.5 px-2 sm:px-4',
            index > 0 && 'border-s border-iv-rule',
          )}
        >
          <span
            className={cn(
              'font-invite tabular-nums text-iv-ink',
              isCard
                ? 'text-[clamp(0.8rem,3.2cqw,1.15rem)]'
                : 'text-[clamp(1.5rem,1rem+2.2vw,2.5rem)]',
            )}
          >
            {formatPadded(unit.value, language)}
          </span>
          <span
            className={cn(
              'eyebrow text-iv-ink-muted',
              isCard && 'text-[0.4375rem] ltr:tracking-[0.12em]',
            )}
          >
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  )
}
