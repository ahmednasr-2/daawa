import { CalendarDays, Clock, MapPin, Shirt } from 'lucide-react'

import { useI18n } from '@/i18n/useI18n'
import { formatFullDate, formatTime } from '@/lib/format'
import { mapsSearchUrl } from '@/lib/share'
import type { Invitation } from '@/types/invitation'

interface EventDetailsProps {
  invitation: Invitation
}

export function EventDetails({ invitation }: EventDetailsProps) {
  const { t, localize, language } = useI18n()

  const venueName = localize(invitation.venue.name)
  const venueCity = localize(invitation.venue.city)
  const mapsUrl =
    invitation.venue.mapsUrl ?? mapsSearchUrl(`${venueName} ${venueCity}`)

  const rows = [
    {
      icon: CalendarDays,
      label: t.invitation.theDay,
      value: formatFullDate(invitation.date, language),
    },
    {
      icon: Clock,
      label: t.invitation.details,
      value: formatTime(invitation.date, language),
    },
    {
      icon: MapPin,
      label: t.invitation.venue,
      value: `${venueName}, ${localize(invitation.venue.address)}, ${venueCity}`,
    },
    ...(invitation.dressCode
      ? [
          {
            icon: Shirt,
            label: t.invitation.dressCode,
            value: localize(invitation.dressCode),
          },
        ]
      : []),
  ]

  return (
    <div className="flex flex-col gap-6">
      <dl className="flex flex-col divide-y divide-iv-rule border-y border-iv-rule">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-start gap-4 py-4 text-start"
          >
            <row.icon
              className="mt-0.5 size-4 shrink-0 text-iv-accent"
              aria-hidden="true"
            />
            <div className="flex flex-1 flex-col gap-1">
              <dt className="eyebrow text-iv-ink-muted">{row.label}</dt>
              <dd className="text-[0.9375rem] leading-relaxed text-iv-ink">
                {row.value}
              </dd>
            </div>
          </div>
        ))}
      </dl>

      <a
        href={mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex h-12 items-center justify-center gap-2 border border-iv-accent/60 px-6 text-[0.9375rem] font-medium text-iv-ink transition-colors hover:bg-iv-accent/10"
      >
        <MapPin className="size-4" aria-hidden="true" />
        {t.invitation.openInMaps}
      </a>
    </div>
  )
}
